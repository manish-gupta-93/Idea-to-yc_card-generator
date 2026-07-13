# Lib Directory

This directory contains utility functions, singletons, and core abstractions used across the Next.js application. Keeping these decoupled from React components keeps the components slim and perfectly testable.

## Contents

- **`storage.ts`**: Implements the LocalStorage logic that saves a user's generated cards locally. It contains strongly-typed functions defining how generation history is structured, saved, updated (for inline edits), and retrieved in the `history-feed.tsx`.
- **`utils.ts`**: General helper/utility functions. Crucially includes the `cn` function (`clsx` + `tailwind-merge`) which combines and resolves conflicting Tailwind CSS classes. This is highly used by `shadcn` components.
- **`/supabase`**: Contains Supabase-specific client initialization logic.
  - `client.ts`: Instantiates the `@supabase/supabase-js` client using the browser/client-side environment variables (`NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`).
