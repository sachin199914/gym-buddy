create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  age int,
  gender text,
  height_cm int,
  weight_kg numeric(5, 2),
  experience_level text not null,
  goal text not null,
  days_per_week int not null check (days_per_week between 1 and 7),
  session_length_min int not null check (session_length_min between 15 and 180),
  equipment jsonb not null default '[]'::jsonb,
  injuries jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.workout_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  plan_type text not null default 'weekly',
  start_date date not null,
  end_date date not null,
  status text not null default 'active',
  generation_source text not null default 'template',
  created_at timestamptz not null default now()
);

create table if not exists public.workout_days (
  id uuid primary key default gen_random_uuid(),
  plan_id uuid not null references public.workout_plans (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  workout_date date not null,
  focus_area text,
  estimated_minutes int,
  difficulty text,
  status text not null default 'planned',
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.exercises (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text,
  muscle_group text,
  equipment text,
  difficulty text,
  instructions text,
  video_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.workout_day_exercises (
  id uuid primary key default gen_random_uuid(),
  workout_day_id uuid not null references public.workout_days (id) on delete cascade,
  exercise_id uuid references public.exercises (id) on delete set null,
  exercise_name text not null,
  sets int,
  reps text,
  duration_sec int,
  rest_sec int,
  sort_order int not null default 0,
  target_weight text,
  notes text
);

create table if not exists public.workout_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  workout_day_id uuid references public.workout_days (id) on delete set null,
  completed boolean not null default false,
  actual_duration_min int,
  calories_burned int,
  perceived_difficulty int check (perceived_difficulty between 1 and 10),
  energy_level int check (energy_level between 1 and 10),
  mood text,
  feedback text,
  completed_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.progress_metrics (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  weight_kg numeric(5, 2),
  body_fat numeric(5, 2),
  chest_cm numeric(5, 2),
  waist_cm numeric(5, 2),
  arms_cm numeric(5, 2),
  notes text,
  recorded_on date not null,
  created_at timestamptz not null default now()
);

create table if not exists public.streaks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique not null references auth.users (id) on delete cascade,
  current_streak int not null default 0,
  longest_streak int not null default 0,
  xp int not null default 0,
  level int not null default 1,
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.workout_plans enable row level security;
alter table public.workout_days enable row level security;
alter table public.workout_day_exercises enable row level security;
alter table public.workout_logs enable row level security;
alter table public.progress_metrics enable row level security;
alter table public.streaks enable row level security;

create policy "profiles are viewable by owner"
on public.profiles
for select
using (auth.uid() = id);

create policy "profiles are insertable by owner"
on public.profiles
for insert
with check (auth.uid() = id);

create policy "profiles are updatable by owner"
on public.profiles
for update
using (auth.uid() = id);

create policy "plans are owned by user"
on public.workout_plans
for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "workout days are owned by user"
on public.workout_days
for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "workout day exercises map to owned day"
on public.workout_day_exercises
for all
using (
  exists (
    select 1
    from public.workout_days
    where public.workout_days.id = workout_day_id
      and public.workout_days.user_id = auth.uid()
  )
)
with check (
  exists (
    select 1
    from public.workout_days
    where public.workout_days.id = workout_day_id
      and public.workout_days.user_id = auth.uid()
  )
);

create policy "logs are owned by user"
on public.workout_logs
for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "metrics are owned by user"
on public.progress_metrics
for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "streak rows are owned by user"
on public.streaks
for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);
