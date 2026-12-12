-- Portal Integrativa — esquema inicial
-- Rode no Supabase: SQL Editor → cole este arquivo → Run

-- ============ TIPOS ============
create type public.user_role as enum ('patient', 'admin');
create type public.patient_stage as enum ('novo', 'triagem', 'em_tratamento', 'acompanhamento', 'alta');
create type public.appointment_status as enum ('solicitada', 'confirmada', 'realizada', 'cancelada');
create type public.appointment_modality as enum ('presencial', 'online');
create type public.appointment_kind as enum ('primeira', 'retorno');
create type public.note_visibility as enum ('private', 'shared');

-- ============ PERFIS (paciente + anamnese) ============
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  role public.user_role not null default 'patient',
  full_name text not null default '',
  email text,
  phone text,
  birth_date date,
  city text,
  main_complaint text,
  health_history text,
  medications text,
  allergies text,
  goals text,
  interests text[] default '{}',
  stage public.patient_stage not null default 'novo',
  consent_lgpd_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.appointments (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.profiles (id) on delete cascade,
  scheduled_at timestamptz,
  preferred_period text,
  modality public.appointment_modality not null default 'online',
  kind public.appointment_kind not null default 'primeira',
  status public.appointment_status not null default 'solicitada',
  patient_message text,
  created_at timestamptz not null default now()
);
create index on public.appointments (patient_id);
create index on public.appointments (scheduled_at);

-- Evolução clínica (privada = só a médica; compartilhada = paciente também vê)
create table public.notes (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.profiles (id) on delete cascade,
  author_id uuid references public.profiles (id) on delete set null,
  content text not null,
  visibility public.note_visibility not null default 'private',
  created_at timestamptz not null default now()
);
create index on public.notes (patient_id);

-- Diário de bem-estar preenchido pelo paciente (escalas 0–10)
create table public.checkins (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.profiles (id) on delete cascade,
  day date not null default current_date,
  energy smallint check (energy between 0 and 10),
  sleep smallint check (sleep between 0 and 10),
  pain smallint check (pain between 0 and 10),
  mood smallint check (mood between 0 and 10),
  weight numeric(5, 1),
  note text,
  created_at timestamptz not null default now(),
  unique (patient_id, day)
);

-- ============ FUNÇÕES ============
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

-- Cria o perfil automaticamente no cadastro
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, phone, consent_lgpd_at)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    new.raw_user_meta_data ->> 'phone',
    case when (new.raw_user_meta_data ->> 'consent') = 'true' then now() end
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Paciente não pode alterar o próprio papel, etapa ou consentimento
create or replace function public.protect_profile_fields()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  -- só restringe requisições de usuários logados no site; SQL Editor/servidor (sem JWT) pode alterar
  if auth.uid() is not null and not public.is_admin() then
    new.role := old.role;
    new.stage := old.stage;
    new.consent_lgpd_at := old.consent_lgpd_at;
    new.email := old.email;
  end if;
  new.updated_at := now();
  return new;
end;
$$;

create trigger profiles_protect
  before update on public.profiles
  for each row execute function public.protect_profile_fields();

-- ============ RLS ============
alter table public.profiles enable row level security;
alter table public.appointments enable row level security;
alter table public.notes enable row level security;
alter table public.checkins enable row level security;

-- profiles
create policy "perfil: ver o próprio ou admin" on public.profiles
  for select using (id = (select auth.uid()) or public.is_admin());
create policy "perfil: editar o próprio ou admin" on public.profiles
  for update using (id = (select auth.uid()) or public.is_admin());

-- appointments
create policy "consulta: ver as próprias ou admin" on public.appointments
  for select using (patient_id = (select auth.uid()) or public.is_admin());
create policy "consulta: paciente solicita" on public.appointments
  for insert with check (
    (patient_id = (select auth.uid()) and status = 'solicitada' and scheduled_at is null)
    or public.is_admin()
  );
create policy "consulta: admin altera" on public.appointments
  for update using (public.is_admin());
create policy "consulta: admin exclui" on public.appointments
  for delete using (public.is_admin());

-- notes
create policy "evolução: admin total" on public.notes
  for all using (public.is_admin()) with check (public.is_admin());
create policy "evolução: paciente vê compartilhadas" on public.notes
  for select using (patient_id = (select auth.uid()) and visibility = 'shared');

-- checkins
create policy "diário: paciente gerencia o próprio" on public.checkins
  for all using (patient_id = (select auth.uid())) with check (patient_id = (select auth.uid()));
create policy "diário: admin lê" on public.checkins
  for select using (public.is_admin());

-- funções internas: sem execução direta pela API
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- ============ DEPOIS DO PRIMEIRO CADASTRO DA DOUTORA ============
-- update public.profiles set role = 'admin' where email = 'EMAIL-DA-DRA@exemplo.com';
