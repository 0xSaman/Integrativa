import { firstNameOf } from '@/lib/format'
import Anthropic from '@anthropic-ai/sdk'
import { NextResponse } from 'next/server'
import { getSessionProfile } from '@/lib/supabase/server'
import { DAILY_LIMIT, MODEL, greeting, systemPrompt, tools } from '@/lib/ai/anamnese-agent'
import { cleanRecord, diffRecord, legacyMirror, type HealthRecord } from '@/lib/health'
import type { InterviewMessage } from '@/lib/types'

export const runtime = 'nodejs'
export const maxDuration = 60

type Body = { action?: 'start' | 'consent' | 'message'; message?: string }

export async function POST(req: Request) {
  const { supabase, user, profile } = await getSessionProfile()
  if (!user || !profile) return NextResponse.json({ error: 'Sessão expirada. Entre novamente.' }, { status: 401 })

  const body = (await req.json().catch(() => ({}))) as Body
  const firstName = firstNameOf(profile.full_name, 'tudo bem')

  if (body.action === 'consent') {
    await supabase.from('profiles').update({ ai_consent_at: new Date().toISOString() }).eq('id', user.id)
    return NextResponse.json({ ok: true })
  }
  if (!profile.ai_consent_at) return NextResponse.json({ error: 'É preciso aceitar o termo da entrevista.' }, { status: 403 })

  if (body.action === 'start') {
    const { count } = await supabase.from('interview_messages').select('id', { count: 'exact', head: true }).eq('patient_id', user.id)
    // inicia a conversa (ou retoma, para quem volta para acrescentar algo)
    const { data: last } = await supabase
      .from('interview_messages')
      .select('role, created_at')
      .eq('patient_id', user.id)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()
    const stale = last && Date.now() - new Date(last.created_at).getTime() > 6 * 3600e3
    if (!count || stale) {
      await supabase.from('interview_messages').insert({ patient_id: user.id, role: 'assistant', content: greeting(firstName, !!count) })
    }
    const { data } = await supabase.from('interview_messages').select('*').eq('patient_id', user.id).order('created_at')
    return NextResponse.json({ messages: data ?? [] })
  }

  // ---- mensagem do paciente ----
  const text = (body.message ?? '').trim().slice(0, 3000)
  if (!text) return NextResponse.json({ error: 'Mensagem vazia.' }, { status: 400 })
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ error: 'A entrevista com IA ainda não foi ativada. Use o formulário da ficha de saúde.' }, { status: 503 })
  }

  const since = new Date(Date.now() - 24 * 3600e3).toISOString()
  const { count: today } = await supabase
    .from('interview_messages')
    .select('id', { count: 'exact', head: true })
    .eq('patient_id', user.id)
    .eq('role', 'user')
    .gte('created_at', since)
  if ((today ?? 0) >= DAILY_LIMIT) {
    return NextResponse.json({ error: 'Limite diário da entrevista atingido. Continue amanhã ou fale pelo WhatsApp.' }, { status: 429 })
  }

  await supabase.from('interview_messages').insert({ patient_id: user.id, role: 'user', content: text })

  const { data: hist } = await supabase
    .from('interview_messages')
    .select('role, content, created_at')
    .eq('patient_id', user.id)
    .order('created_at', { ascending: false })
    .limit(40)
  const history = ((hist ?? []) as Pick<InterviewMessage, 'role' | 'content'>[]).reverse()

  // a API exige começar com "user" e alternar papéis
  const messages: Anthropic.MessageParam[] = []
  for (const m of history) {
    const prev = messages[messages.length - 1]
    if (prev && prev.role === m.role) prev.content = `${prev.content}\n\n${m.content}`
    else messages.push({ role: m.role, content: m.content })
  }
  if (messages[0]?.role === 'assistant') messages.unshift({ role: 'user', content: 'Olá, quero fazer minha entrevista de saúde.' })

  let record: HealthRecord = { ...(profile.health_record ?? {}) }
  let concluded = !!profile.interview_completed_at
  let updated = false
  let reply = ''
  const client = new Anthropic()

  try {
    for (let step = 0; step < 4; step++) {
      const res = await client.messages.create({
        model: MODEL,
        max_tokens: 1200,
        system: systemPrompt(profile, record, concluded),
        tools,
        messages,
      })
      const textOut = res.content.filter((b): b is Anthropic.TextBlock => b.type === 'text').map((b) => b.text).join('\n').trim()
      const toolUses = res.content.filter((b): b is Anthropic.ToolUseBlock => b.type === 'tool_use')
      if (textOut) reply = textOut
      if (res.stop_reason !== 'tool_use' || toolUses.length === 0) break

      messages.push({ role: 'assistant', content: res.content })
      const results: Anthropic.ToolResultBlockParam[] = []
      for (const tu of toolUses) {
        if (tu.name === 'concluir_entrevista') {
          const input = (tu.input ?? {}) as { resumo?: string; pontos_de_atencao?: string; perguntas_em_aberto?: string }
          if (!concluded) {
            concluded = true
            updated = true
            await supabase.from('profiles').update({ interview_completed_at: new Date().toISOString() }).eq('id', user.id)
            const changes: Record<string, string> = {}
            if (input.resumo) changes.resumo = input.resumo
            if (input.pontos_de_atencao) changes.pontos_de_atencao = input.pontos_de_atencao
            if (input.perguntas_em_aberto) changes.perguntas_em_aberto = input.perguntas_em_aberto
            await supabase.from('health_entries').insert({
              patient_id: user.id,
              source: 'ia',
              summary: 'Entrevista "Conte-me sobre Você" concluída — resumo para a médica.',
              changes,
            })
          }
          results.push({ type: 'tool_result', tool_use_id: tu.id, content: 'Entrevista concluída e resumo enviado à médica.' })
          continue
        }
        const input = (tu.input ?? {}) as { campos?: Record<string, unknown>; resumo?: string }
        const next = { ...record, ...cleanRecord(input.campos ?? {}) }
        const changes = diffRecord(record, next)
        if (Object.keys(changes).length) {
          record = next
          updated = true
          await supabase
            .from('profiles')
            .update({ health_record: record, ...legacyMirror(record) })
            .eq('id', user.id)
          await supabase.from('health_entries').insert({
            patient_id: user.id,
            source: 'ia',
            summary: input.resumo || 'Ficha atualizada pela conversa.',
            changes,
          })
        }
        results.push({ type: 'tool_result', tool_use_id: tu.id, content: 'Ficha atualizada.' })
      }
      messages.push({ role: 'user', content: results })
    }
  } catch (e) {
    console.error('entrevista IA', e)
    return NextResponse.json({ error: 'A assistente está indisponível no momento. Tente novamente em instantes.' }, { status: 502 })
  }

  if (!reply) reply = 'Anotado! Quer contar mais alguma coisa?'
  await supabase.from('interview_messages').insert({ patient_id: user.id, role: 'assistant', content: reply })
  return NextResponse.json({ reply, updated, concluded })
}
