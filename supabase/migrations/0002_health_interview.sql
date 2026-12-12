-- Entrevista de saúde com IA + histórico de saúde

alter table public.profiles
  add column if not exists health_record jsonb not null default '{}'::jsonb,
  add column if not exists ai_consent_at timestamptz;

-- Conversa da entrevista (visível ao paciente e à médica)
create table public.interview_messages (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.profiles (id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  created_at timestamptz not null default now()
);
create index on public.interview_messages (patient_id, created_at);

-- Linha do tempo do histórico de saúde (cada acréscimo ou alteração)
create table public.health_entries (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.profiles (id) on delete cascade,
  source text not null check (source in ('ia', 'paciente', 'medica')),
  summary text not null,
  changes jsonb not null default '{}'::jsonb,
  flag boolean not null default false,
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);
create index on public.health_entries (patient_id, created_at desc);
create index on public.health_entries (reviewed_at) where reviewed_at is null;

alter table public.interview_messages enable row level security;
alter table public.health_entries enable row level security;

create policy "entrevista: ver a própria ou admin" on public.interview_messages
  for select using (patient_id = (select auth.uid()) or public.is_admin());
create policy "entrevista: paciente registra a própria" on public.interview_messages
  for insert with check (patient_id = (select auth.uid()));

create policy "histórico: ver o próprio ou admin" on public.health_entries
  for select using (patient_id = (select auth.uid()) or public.is_admin());
create policy "histórico: paciente registra o próprio" on public.health_entries
  for insert with check (
    (patient_id = (select auth.uid()) and source in ('ia', 'paciente') and reviewed_at is null)
    or public.is_admin()
  );
create policy "histórico: admin marca como lido" on public.health_entries
  for update using (public.is_admin());
