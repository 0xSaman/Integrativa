/**
 * Camada de provedor de IA — troca de modelo só pelas variáveis de ambiente.
 *
 *   AI_PROVIDER = anthropic (padrão) | gemini | groq | openai-compatible
 *   AI_API_KEY  = chave do provedor (para anthropic também aceita ANTHROPIC_API_KEY; para gemini, GEMINI_API_KEY)
 *   GEMINI_MODEL / ANTHROPIC_MODEL / GROQ_MODEL = modelo de cada provedor (opcional)
 *   AI_MODEL    = opcional, sobrescreve o modelo de qualquer provedor
 *   AI_BASE_URL = obrigatório apenas para openai-compatible
 *   GEMINI_FALLBACK_MODEL / AI_FALLBACK_MODEL = reserva quando o principal estiver sobrecarregado (padrão gemini-3.5-flash)
 *
 * Fase de testes: AI_PROVIDER=gemini (camada gratuita — usar só dados fictícios).
 * Produção: AI_PROVIDER=anthropic + ANTHROPIC_API_KEY.
 */
import Anthropic from '@anthropic-ai/sdk'
import OpenAI from 'openai'

export type Provider = 'anthropic' | 'gemini' | 'groq' | 'openai-compatible'

export type ChatMessage = { role: 'user' | 'assistant'; content: string }
export type ToolDef = { name: string; description: string; input_schema: Record<string, unknown> }
export type ToolHandler = (name: string, input: Record<string, unknown>) => Promise<string>

const DEFAULTS: Record<Provider, { model: string; baseURL?: string }> = {
  anthropic: { model: 'claude-sonnet-5-5' },
  gemini: { model: 'gemini-3.6-flash', baseURL: 'https://generativelanguage.googleapis.com/v1beta/openai/' },
  groq: { model: 'openai/gpt-oss-120b', baseURL: 'https://api.groq.com/openai/v1' },
  'openai-compatible': { model: '' },
}

export function aiConfig() {
  const provider = ((process.env.AI_PROVIDER || 'anthropic').toLowerCase() as Provider) in DEFAULTS
    ? ((process.env.AI_PROVIDER || 'anthropic').toLowerCase() as Provider)
    : 'anthropic'
  const apiKey = (
    process.env.AI_API_KEY ||
    (provider === 'anthropic' ? process.env.ANTHROPIC_API_KEY : provider === 'gemini' ? process.env.GEMINI_API_KEY : provider === 'groq' ? process.env.GROQ_API_KEY : undefined)
  )
    ?.trim()
    .replace(/^["']|["']$/g, '')
  const providerModel =
    provider === 'anthropic' ? process.env.ANTHROPIC_MODEL : provider === 'gemini' ? process.env.GEMINI_MODEL : provider === 'groq' ? process.env.GROQ_MODEL : undefined
  const model = process.env.AI_MODEL || providerModel || DEFAULTS[provider].model
  const baseURL = process.env.AI_BASE_URL || DEFAULTS[provider].baseURL
  return { provider, apiKey, model, baseURL, testMode: provider !== 'anthropic' }
}

/** Executa um turno do agente, resolvendo chamadas de ferramenta, e devolve o texto final. */
export async function runAgentTurn(opts: {
  system: () => string
  history: ChatMessage[]
  tools: ToolDef[]
  onTool: ToolHandler
  maxSteps?: number
}): Promise<string> {
  const cfg = aiConfig()
  if (!cfg.apiKey) throw new Error('AI_NOT_CONFIGURED')
  return cfg.provider === 'anthropic' ? runAnthropic(cfg, opts) : runOpenAI(cfg, opts)
}

type Cfg = ReturnType<typeof aiConfig>
type Opts = Parameters<typeof runAgentTurn>[0]

async function runAnthropic(cfg: Cfg, { system, history, tools, onTool, maxSteps = 4 }: Opts) {
  const client = new Anthropic({ apiKey: cfg.apiKey })
  const messages: Anthropic.MessageParam[] = history.map((m) => ({ role: m.role, content: m.content }))
  let reply = ''
  for (let step = 0; step < maxSteps; step++) {
    const res = await client.messages.create({
      model: cfg.model,
      max_tokens: 1200,
      system: system(),
      tools: tools as Anthropic.Tool[],
      messages,
    })
    const text = res.content.filter((b): b is Anthropic.TextBlock => b.type === 'text').map((b) => b.text).join('\n').trim()
    const uses = res.content.filter((b): b is Anthropic.ToolUseBlock => b.type === 'tool_use')
    if (text) reply = text
    if (res.stop_reason !== 'tool_use' || uses.length === 0) break
    messages.push({ role: 'assistant', content: res.content })
    const results: Anthropic.ToolResultBlockParam[] = []
    for (const u of uses) {
      results.push({ type: 'tool_result', tool_use_id: u.id, content: await onTool(u.name, (u.input ?? {}) as Record<string, unknown>) })
    }
    messages.push({ role: 'user', content: results })
  }
  return reply
}

async function runOpenAI(cfg: Cfg, { system, history, tools, onTool, maxSteps = 4 }: Opts) {
  const client = new OpenAI({ apiKey: cfg.apiKey, baseURL: cfg.baseURL, timeout: 25000, maxRetries: 0 })
  const oaTools = tools.map((t) => ({
    type: 'function' as const,
    function: { name: t.name, description: t.description, parameters: t.input_schema },
  }))
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const convo: any[] = history.map((m) => ({ role: m.role, content: m.content }))
  let reply = ''
  for (let step = 0; step < maxSteps; step++) {
    const res = await createWithFallback(client, cfg, {
      max_tokens: 1500,
      messages: [{ role: 'system', content: system() }, ...convo],
      tools: oaTools,
      // conversa de acolhimento não precisa de raciocínio longo: respostas mais rápidas
      ...(cfg.provider === 'gemini' ? { reasoning_effort: 'low' as const } : {}),
    })
    const msg = res.choices[0]?.message
    if (!msg) break
    const text = (msg.content ?? '').trim()
    if (text) reply = text
    const calls = (msg.tool_calls ?? []).filter((c) => c.type === 'function')
    if (!calls.length) break
    convo.push({ role: 'assistant', content: msg.content ?? '', tool_calls: msg.tool_calls })
    for (const c of calls) {
      let input: Record<string, unknown> = {}
      try {
        input = JSON.parse(c.function.arguments || '{}')
      } catch {
        input = {}
      }
      convo.push({ role: 'tool', tool_call_id: c.id, content: await onTool(c.function.name, input) })
    }
  }
  return reply
}

/** Modelo reserva quando o principal está sobrecarregado (503), sem cota (429) ou demora demais */
function fallbackModel(cfg: Cfg) {
  if (process.env.AI_FALLBACK_MODEL) return process.env.AI_FALLBACK_MODEL
  if (cfg.provider === 'gemini') return process.env.GEMINI_FALLBACK_MODEL || 'gemini-3.5-flash'
  return null
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function createWithFallback(client: OpenAI, cfg: Cfg, params: any) {
  try {
    return await client.chat.completions.create({ ...params, model: cfg.model })
  } catch (e) {
    const status = (e as { status?: number })?.status
    const timedOut = e instanceof OpenAI.APIConnectionTimeoutError
    const alt = fallbackModel(cfg)
    if (!alt || alt === cfg.model || !(status === 503 || status === 429 || status === 500 || timedOut)) throw e
    console.warn(`IA: ${cfg.model} indisponível (${status ?? 'timeout'}), usando ${alt}`)
    return await client.chat.completions.create({ ...params, model: alt })
  }
}
