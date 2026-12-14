# Portal Integrativa — Dra. Bianca Bragaglia

Portal de Medicina Integrativa e Canabinoide: site público, cadastro de pacientes, área do paciente e painel da médica.

**Stack:** Next.js 15 (App Router) · Supabase (Auth + Postgres + RLS) · Tailwind CSS · Vercel

## O que tem

| Área | Rotas | Recursos |
|---|---|---|
| Site público | `/`, `/medicina-integrativa`, `/fitoterapia`, `/cannabis-medicinal`, `/jejum`, `/privacidade` | Hero, 4 pilares, frases, jornada, FAQ, WhatsApp flutuante, SEO (schema Physician) |
| Cadastro / login | `/cadastro`, `/entrar` | Conta com e-mail e senha, consentimento LGPD, recuperação de senha |
| Área do paciente | `/paciente`, `/paciente/ficha` | Ficha de saúde (anamnese), solicitar consulta, etapa do tratamento, orientações da médica, diário de bem-estar com gráfico |
| Conte-me sobre Você (agente IA) | `/paciente/entrevista` | Agente especialista em anamnese integrativa (`src/lib/ai/anamnese-agent.ts`): roteiro em 8 fases, registra a ficha durante a conversa, entrega resumo à médica ao concluir; paciente volta quando quiser para acrescentar |
| Painel da médica | `/admin`, `/admin/agenda`, `/admin/pacientes/[id]` | Indicadores, solicitações (confirmar horário), agenda, pacientes por etapa, evolução clínica (privada/compartilhada), diário do paciente |

## Colocar no ar

1. **Supabase** → crie o projeto (região *South America – São Paulo*).
   - SQL Editor → rode, em ordem, os arquivos de `supabase/migrations/`.
   - Authentication → URL Configuration: *Site URL* = domínio final; *Redirect URLs* = `https://SEU-DOMINIO/auth/callback` (e `http://localhost:3000/auth/callback` para testes).
   - Authentication → Email templates: traduza para português (opcional).
2. **Vercel** → importe o repositório e defina as variáveis de `.env.example`:
   `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL` e a IA da conversa: **testes** `AI_PROVIDER=gemini` + `GEMINI_API_KEY` (grátis, só dados fictícios); **produção** `AI_PROVIDER=anthropic` + `ANTHROPIC_API_KEY`. Chaves sempre como *Sensitive*. A troca é feita só nas variáveis (`src/lib/ai/llm.ts`).
3. **Conta da doutora / equipe (sem e-mail)** → Supabase → Authentication → Users → *Add user → Create new user* com
   `usuario@integrativa.local` e *Auto confirm user* marcado. No login do site basta digitar `usuario` e a senha.
   Depois, no SQL Editor:
   ```sql
   update public.profiles set role = 'admin' where email = 'usuario@integrativa.local';
   ```
   Ao entrar, ela é levada ao `/admin`. Conta atual da médica: usuário `bianca`.

## Desenvolvimento

```bash
cp .env.example .env.local   # preencha as chaves
npm install
npm run dev
```

## Editar conteúdo

Textos, frases, telefone e CRM ficam em `src/lib/site.ts`. Itens marcados com `TODO` precisam de confirmação da doutora (formação, RQE, foto, endereço).

## Segurança e conformidade

- Row Level Security em todas as tabelas: paciente só vê os próprios dados; notas privadas só a médica vê.
- Paciente não consegue alterar papel, etapa ou consentimento (trigger `protect_profile_fields`).
- Conteúdo escrito para respeitar a Res. CFM 2.336/2023 (sem promessa de resultado) e a RDC Anvisa 1.015/2026 (sem divulgação de marcas de produtos de Cannabis).
