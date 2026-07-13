# App Directory

This directory contains the core routes and API endpoints for the **Idea to Startup Card Generator** application, built using the Next.js App Router paradigm.

## Structure

### `/api`
Contains all server-side API endpoints for the application:
- `/api/generate`: Primary endpoint that takes a user's idea and uses OpenAI (`gpt-4o-mini`) via the Vercel AI SDK to generate structured startup card data. Includes Upstash rate-limiting to prevent abuse.
- `/api/roast`: Generates a brutal, VC-style roast for the startup idea to provide comedic value.
- `/api/regenerate-field`: Allows users to individually regenerate specific fields on their startup card using AI without replacing the rest of the card.
- `/api/cards`: Handles server-side fetching, posting, and retrieval of cards to/from the Supabase database for the public gallery view.

### Root Pages & Layouts
- `page.tsx`: The main landing page encompassing the Idea Input Form, the generated Startup Card viewer, the History Feed, and the Gallery view.
- `layout.tsx`: Defines the root HTML shell, global font imports (Geist), metadata for SEO, and wraps the application in its theme provider.
- `globals.css`: Tailwind CSS imports and custom root CSS variable definitions for shadcn theming.

## Key Technical Details
All routing relies on Next.js 14+ App Router standards. API routes are built as standardized Next.js route handlers exporting `GET`/`POST` functions, heavily utilizing `NextResponse` and Zod validation.
