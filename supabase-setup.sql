-- Run this in your Supabase SQL Editor
-- https://app.supabase.com/project/<your-project>/editor

create table if not exists courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  progress integer not null default 0 check (progress >= 0 and progress <= 100),
  icon_name text not null default 'BookOpen',
  created_at timestamptz not null default now()
);

-- Enable Row Level Security (recommended)
alter table courses enable row level security;

-- Allow public read access (anon key)
create policy "Public courses are viewable by everyone"
  on courses for select
  using (true);

-- Seed data
insert into courses (title, progress, icon_name) values
  ('Advanced React Patterns', 75, 'Code2'),
  ('PostgreSQL for Developers', 42, 'Database'),
  ('UI Design Fundamentals', 88, 'Palette'),
  ('Machine Learning Basics', 20, 'Brain');
