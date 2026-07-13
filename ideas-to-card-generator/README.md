# Idea to Startup Card Generator 🚀

Welcome to the **Idea to Startup Card Generator**, an entertaining, interactive web application built with Next.js that takes raw startup ideas and uses AI to generate polished, sarcastic, and highly shareable "Startup Cards" (think Y Combinator-style one-pagers).

## Features

- **AI-Powered Card Generation**: Input any raw startup idea and watch as our OpenAI integration (`gpt-4o-mini`) structures it into a catchy name, tagline, target audience, problem/solution, fake Total Addressable Market (TAM), and an over-the-top "Founder Vibe Score".
- **VC Roasts**: Request a completely brutal, VC-style teardown of your generated startup directly on the card with the Roast API.
- **Inline Editing & AI Regeneration**: Don't like the generated specific field? Click directly on any text to either edit it manually or hit "Regenerate" to have the AI re-evaluate that single trait while keeping the rest of the card intact.
- **High-Quality Export to Socials**: We leverage `html-to-image` using a forced desktop aspect-ratio layout buffer. This assures that when users download their card to their device or mobile phone, the image renders perfectly uncropped, ready to be posted to Twitter/X.
- **Local History & Supabase Gallery**: Automatically syncs generations to your browser's `localStorage` via a stylized History Feed. Outstanding generations can be posted to the remote Supabase database, showing up in the community Gallery Feed.
- **Upstash Rate Limiting**: The platform integrates Upstash Redis specifically via the Vercel AI SDK wrappers to automatically mitigate API abuse and limit token expenditure.

## Architecture & Directory Structure Overview

To help you get maximum context on the codebase, we've created a comprehensive `README.md` file within every single core directory. Here is a brief map:

- **`/app`**: Next.js App Router core—contains pages, layouts, global CSS, and strictly server-side `/api` endpoints (Generate, Roast, Regenerate, Cards). Read more in [`/app/README.md`](./app/README.md).
- **`/components`**: All strictly UI files. Segregated into `/ui` for headless primitives (shadcn), `/layout` for framing, and `/features` for the heavy logical React pieces. Read more in [`/components/README.md`](./components/README.md).
- **`/lib`**: Framework-agnostic utilities (`utils.ts`) alongside singleton clients for `localStorage` and `supabase`. Read more in [`/lib/README.md`](./lib/README.md).
- **`/supabase`**: Contains the SQL generation schemas needed to reproduce the remote database environment. Read more in [`/supabase/README.md`](./supabase/README.md).
- **`/types`**: TypeScript type safety declarations, heavily featuring Supabase auto-generated interfaces. Read more in [`/types/README.md`](./types/README.md).

## Getting Started

First, make sure you configure your `.env.local` to incorporate your `OPENAI_API_KEY`, `KV_REST_API...` (Upstash), and `NEXT_PUBLIC_SUPABASE...` environment variables.

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
# or yarn dev / pnpm dev / bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the live generator.
