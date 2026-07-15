-- Create profiles table
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text not null,
  email text not null,
  phone text,
  created_at timestamptz default now() not null
);

-- Create services table
create table public.services (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  description text,
  price text not null,
  duration integer, -- in minutes
  active boolean default true,
  created_at timestamptz default now() not null
);

-- Create appointments table
create table public.appointments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete cascade not null,
  service_id uuid references public.services on delete cascade not null,
  appointment_date date not null,
  appointment_time time not null,
  status text default 'pending' check (status in ('pending', 'confirmed', 'cancelled')),
  notes text,
  created_at timestamptz default now() not null
);

-- Create contact_messages table
create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  status text default 'new' check (status in ('new', 'read', 'responded')),
  created_at timestamptz default now() not null
);

-- Enable RLS
alter table public.profiles enable row level security;
alter table public.services enable row level security;
alter table public.appointments enable row level security;
alter table public.contact_messages enable row level security;

-- RLS Policies for profiles
create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can insert their own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- RLS Policies for services (public read)
create policy "Anyone can view active services"
  on public.services for select
  using (active = true);

-- RLS Policies for appointments
create policy "Users can view their own appointments"
  on public.appointments for select
  using (auth.uid() = user_id);

create policy "Users can create their own appointments"
  on public.appointments for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own appointments"
  on public.appointments for update
  using (auth.uid() = user_id);

-- RLS Policies for contact_messages (anyone can create)
create policy "Anyone can create contact messages"
  on public.contact_messages for insert
  with check (true);

-- Create trigger for profile creation
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    new.email
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Insert initial services data
insert into public.services (name, category, description, price, duration, active) values
  ('Neuropsychological Assessment', 'Brain Scans & Assessments', 'Comprehensive assessment of cognitive function', 'Dependent on tests', 60, true),
  ('Neuroimaging', 'Brain Scans & Assessments', 'Advanced brain imaging services', 'Dependent on scan', 90, true),
  ('Medico-legal Assessments', 'Brain Scans & Assessments', 'Professional assessments for legal purposes', 'Variable', 120, true),
  ('Brain Profiling', 'Brain Scans & Assessments', 'Detailed brain profiling analysis', 'R2,500', 90, true),
  ('Dietician', 'Therapy & Wellness', 'Nutritional counseling and diet planning', 'Variable', 60, true),
  ('Hormone Assessment & Screening', 'Therapy & Wellness', 'Comprehensive hormone evaluation', 'Variable', 60, true),
  ('Psychometry', 'Therapy & Wellness', 'Psychological testing and measurement', 'Variable', 90, true),
  ('Educational Psychologist', 'Therapy & Wellness', 'Educational psychology services', 'Variable', 60, true),
  ('Industrial Psychology', 'Therapy & Wellness', 'Workplace psychology services', 'Variable', 60, true),
  ('Occupational Therapy', 'Therapy & Wellness', 'Occupational therapy sessions', 'Variable', 60, true),
  ('Life Coach', 'Therapy & Wellness', 'Personal development coaching', 'Variable', 60, true),
  ('Online Therapy', 'Therapy & Wellness', 'Remote therapy sessions', 'R350', 60, true),
  ('ADHD Symptom Management for Adults', 'Classes & Support', 'Managing ADHD symptoms in adults', 'Contact us', 90, true),
  ('Mindfulness Training', 'Classes & Support', 'Mindfulness and meditation techniques', 'Contact us', 60, true),
  ('Anxiety & Stress Management', 'Classes & Support', 'Coping strategies for anxiety and stress', 'Contact us', 60, true),
  ('Sleep Disorders', 'Classes & Support', 'Treatment for sleep-related issues', 'Contact us', 60, true),
  ('Yoga for Mental Health', 'Classes & Support', 'Therapeutic yoga sessions', 'From R130', 60, true),
  ('Support Group: Brain Injuries', 'Classes & Support', 'Support group for brain injury patients', 'Contact us', 90, true),
  ('Support Group for Men', 'Classes & Support', 'Men''s support group sessions', 'R250', 90, true);