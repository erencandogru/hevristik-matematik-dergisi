-- Supabase panelinde: SQL Editor -> New query -> bu dosyanın TAMAMINI yapıştırın -> Run.
-- Tekrar çalıştırmak güvenlidir.

create table if not exists public.users (
  id            uuid primary key default gen_random_uuid(),
  name          text not null,
  email         text not null unique,
  role          text not null default 'user' check (role in ('admin', 'user')),
  password_hash text not null,
  created_at    timestamptz not null default now()
);

create table if not exists public.submissions (
  id           uuid primary key,
  file_name    text not null,
  file_size    bigint not null,
  file_type    text not null check (file_type in ('doc', 'docx')),
  category     text not null,
  storage_path text,
  submitted_at timestamptz not null default now(),
  user_id      uuid not null references public.users (id) on delete cascade,
  user_name    text not null,
  user_email   text not null
);

create index if not exists submissions_submitted_at_idx on public.submissions (submitted_at desc);

-- Satır düzeyinde güvenlik açık, hiçbir politika YOK: tarayıcıdan (anon anahtarla) bu tablolara kimse erişemez.
-- Tüm erişim, yalnızca sunucudaki gizli anahtar (service role) üzerinden yapılır.
alter table public.users enable row level security;
alter table public.submissions enable row level security;

-- Yazı dosyaları için ÖZEL (herkese kapalı) depo
insert into storage.buckets (id, name, public, file_size_limit)
values ('submissions', 'submissions', false, 10485760)
on conflict (id) do nothing;
