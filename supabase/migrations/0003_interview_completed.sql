-- Marca quando a entrevista inicial "Conte-me sobre Você" foi concluída pelo agente
alter table public.profiles add column if not exists interview_completed_at timestamptz;
