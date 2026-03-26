# Gym Buddy AI

Gym Buddy AI is an adaptive fitness planning platform that turns user goals, schedule constraints, available equipment, and workout feedback into personalized weekly training plans. Instead of giving users a static routine, the system is designed to evolve over time based on missed workouts, effort levels, and consistency trends.

This project is being built as a full-stack portfolio application with a free-friendly deployment strategy using Next.js, Supabase, and Vercel.

Repository: [github.com/sachin199914/gym-buddy](https://github.com/sachin199914/gym-buddy)

## Why This Project

Most fitness apps stop at basic workout tracking. Gym Buddy AI is designed to feel more like a training system than a checklist by combining:

- personalized onboarding inputs
- adaptive workout generation
- workout completion and feedback loops
- progress analytics and streak tracking
- free-tier deployment architecture

The goal is to build a product that demonstrates strong frontend, backend, database, and system design skills in one project.

## Core Features

- Personalized onboarding based on goals, training level, available equipment, schedule, and limitations
- Weekly workout plan generation using structured planning rules
- Daily workout dashboard with focus areas, estimated duration, and exercise breakdown
- Workout logging with completion status, feedback, and session metadata
- Progress tracking for adherence, streaks, and physical metrics
- Adaptive logic that adjusts future plans when users skip sessions or report high effort
- Supabase-backed authentication and relational data storage

## Tech Stack

- Frontend: Next.js, React, Tailwind CSS
- Backend: Next.js App Router and server-side routes
- Database: Supabase Postgres
- Auth: Supabase Auth
- Deployment: Vercel
- Language: TypeScript

## Free Deployment Strategy

This app is intentionally designed around services that can be deployed for free for a personal portfolio project:

- Vercel Hobby for the frontend and serverless app routes
- Supabase Free for Postgres, authentication, and storage

This keeps the MVP deployable without needing a paid backend host or database server.

## Current Project Scope

The MVP focuses on the highest-value product flow:

1. User signs up
2. User completes onboarding
3. System generates a weekly workout plan
4. User views daily workouts
5. User logs completed sessions and feedback
6. System tracks streaks and progress
7. Future plans adapt based on user behavior

Features like wearable integration, voice coaching, and computer vision form correction are intentionally out of scope for the first version.

## Architecture Overview

The app is designed around four main layers:

### 1. Frontend

The frontend presents:

- onboarding flow
- dashboard
- active workout plan
- progress tracking views
- future adaptive recommendations

### 2. Backend

The backend is handled through Next.js route handlers and server logic that:

- manages authenticated user requests
- generates and stores workout plans
- logs completed workouts
- calculates progress metrics
- prepares adaptive changes for future plans

### 3. Intelligence Layer

The first version uses a rules-based workout planner to stay deployment-friendly and avoid requiring paid AI usage. The system can later be upgraded with OpenAI-powered plan generation without changing the core database design.

### 4. Data Layer

Supabase Postgres stores:

- user profiles
- workout plans
- workout days
- exercises
- workout logs
- progress metrics
- streak and XP data

## Database Design

The initial schema includes the following core tables:

- `profiles`
- `workout_plans`
- `workout_days`
- `exercises`
- `workout_day_exercises`
- `workout_logs`
- `progress_metrics`
- `streaks`

The schema and row-level security policies are defined in [supabase/schema.sql](./supabase/schema.sql).

## Project Structure

```text
gym-buddy/
├── public/
├── src/
│   ├── app/
│   │   ├── dashboard/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── lib/
│       ├── mock-data.ts
│       ├── types.ts
│       └── supabase/
├── supabase/
│   └── schema.sql
├── .env.example
├── package.json
└── README.md
```

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/sachin199914/gym-buddy.git
cd gym-buddy
```

### 2. Install dependencies

```bash
npm install
```

### 3. Add environment variables

Create a `.env.local` file using `.env.example` as a reference:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
OPENAI_API_KEY=
```

`OPENAI_API_KEY` is optional for the MVP and is not required if the planner remains rules-based.

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Supabase Setup

1. Create a new Supabase project
2. Open the SQL editor
3. Run the schema from `supabase/schema.sql`
4. Copy your project URL and anon key into `.env.local`

## Deployment

The recommended deployment path is:

1. Push the repository to GitHub
2. Import the project into Vercel
3. Add the Supabase environment variables in Vercel
4. Deploy

This keeps the entire MVP hosted on a free-friendly stack.

## Scripts

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## Roadmap

### MVP

- Supabase Auth integration
- onboarding flow
- rules-based weekly workout generation
- workout dashboard
- workout completion logging
- streak and progress tracking

### Phase 2

- OpenAI-powered workout plan generation
- media recommendations based on workout intensity
- recovery suggestions
- richer analytics

### Phase 3

- wearable integrations
- voice coaching
- computer vision form correction

## Status

Current progress:

- project scaffolded with Next.js
- branded landing page and dashboard shell implemented
- Supabase client helper added
- SQL schema and RLS policies defined
- ready for auth and onboarding implementation

## Resume Summary

Gym Buddy AI is a full-stack fitness intelligence platform that transforms user goals, training constraints, and workout feedback into adaptive personalized training plans. Built with Next.js, Supabase, and Vercel, the system combines relational data modeling, product-focused frontend design, and AI-ready backend architecture to deliver a dynamic fitness experience rather than a static workout tracker.

## License

This project is currently for personal portfolio and educational use.
