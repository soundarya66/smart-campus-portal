create table if not exists public.student_registrations (id uuid primary key default gen_random_uuid(), full_name text not null,usn text,email text not null,phone text not null,department text not null,semester smallint not null check(semester between 1 and 8),gender text,date_of_birth date,address text not null,guardian_name text,hobbies text, created_at timestamptz not null default now());
alter table public.student_registrations enable row level security;
drop policy if exists "Public registration insert" on public.student_registrations;
create policy "Public registration insert" on public.student_registrations for insert to anon with check(true);
grant insert on public.student_registrations to anon;
-- No public SELECT, UPDATE or DELETE policies. Review rows in Supabase Table Editor.
