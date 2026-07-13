# Features Components

The `/features` directory contains all major business-logic components for the Startup Card Generator. Unlike the generic UI primitives in `/components/ui`, these components contain app-specific logic, API calls, and state management.

## Component Overview

- **`startup-card.tsx`**: Displays the final data object returned from the AI. Includes the styling, typography layout (YC style), and the watermark overlay.
- **`idea-input-form.tsx`**: The primary text area + submit button for users to pitch their startup idea. Handles submitting to the `/api/generate` route.
- **`editable-field.tsx`**: A wrapper to make text patches on a generated card editable or individually regeneratable using the `/api/regenerate-field` endpoint.
- **`export-controls.tsx`**: Manages the `html-to-image` conversion of the Startup Card setup. Crucially built to lock the aspect ratio and simulate desktop width during mobile exports to prevent text cropping.
- **`history-feed.tsx`**: Displays a grid of the user's previously generated cards, pulling directly from their `localStorage` stash.
- **`gallery-feed.tsx`**: Connects to the Supabase backend to pull a public feed of generated and saved startup cards for showcasing.
- **`hero-section.tsx`**: Handles the main introductory visual header for the landing page.
- **`roast-section.tsx`**: Houses the specific call-to-action and display block that hits the `/api/roast` API to provide a VC-style teardown.
