# PassFirst

The judgment gym for Canada's new exam era. PassFirst is a scenario-based
exam-prep SaaS for Canadian professional exams — starting with **CIRE** (the
Canadian Investment Regulatory Exam) and expanding to RSE, IFC, LLQP, and the
BC Mortgage Broker exam.

This repository is the application shell (sprint 0). Product logic — questions,
scoring, tutor, payments — arrives in later sprints. Specs in
[`docs/specs/`](docs/specs/) are the source of truth for product decisions.

## Stack

- **Next.js 15** (App Router) + TypeScript (strict)
- **Tailwind CSS v4**
- **Drizzle ORM** + **drizzle-kit**, running against **TiDB Serverless** via
  `@tidbcloud/serverless`
- **Clerk** for auth
- **Stripe** for payments
- **Anthropic SDK** for the tutor
- **Resend** for transactional email
- **PostHog** for analytics
- **MDX** (`@next/mdx`) for content articles
- **Zod** for env + input validation
- **ESLint + Prettier**

## Run locally

Prerequisites: Node 20+ and npm.

```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev
```

App: http://localhost:3000
Health check: http://localhost:3000/api/health

### Database

Schema lives in [`lib/db/schema.ts`](lib/db/schema.ts). Drizzle is configured
for TiDB via [`drizzle.config.ts`](drizzle.config.ts).

```bash
npm run db:generate   # generate SQL migrations from the schema
npm run db:push       # push schema to the database (dev)
npm run db:studio     # open Drizzle Studio
npm run seed          # seed the single initial exam row
```

Migrations output to [`lib/db/migrations/`](lib/db/migrations/).

## Deploy

Deploy on **Vercel**. Set every variable listed in
[`.env.example`](.env.example) in the Vercel project settings, then push.

- Stripe webhook endpoint: `POST /api/webhooks/stripe`
- Health check: `GET /api/health` (verifies the DB connection)

## Structure

```
app/
  (marketing)/       public routes — landing, articles
  (app)/             authenticated product — dashboard, practice, mock, tutor
  api/
    health/          deploy health check
    webhooks/stripe/ Stripe webhook receiver
components/
  ui/                shadcn-style primitives
  marketing/         marketing-section components
lib/
  db/                drizzle schema + client + migrations
  env.ts             zod-validated env accessor
  stripe.ts          Stripe client
  anthropic.ts       Anthropic client
  resend.ts          Resend client
content/articles/    MDX articles (added per sprint)
docs/specs/          product & engineering specs (source of truth)
scripts/seed.ts      seed script
```
