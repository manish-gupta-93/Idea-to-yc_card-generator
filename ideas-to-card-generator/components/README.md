# Components Directory

This directory organizes all React components used across the application. To maintain a clean architecture, components are heavily categorized based on their roles: UI primitives, feature-specific modules, or layout wrappers.

## Directory Breakdown

### `/ui`
Contains highly reusable, primitive structural components primarily generated or adapted via **shadcn/ui**.
- Examples: `Button`, `Input`, `Card`, `Label`, `Dialog`, `Toast`.
- These components are mostly styled with Tailwind CSS and `clsx`/`tailwind-merge` and meant to have zero domain logic.

### `/features`
Contains domain-specific, complex components that piece together UI primitives to build actual features for the Generator.
- **`startup-card.tsx`**: The main presentation layer for the generated card.
- **`idea-input-form.tsx`**: Forms handling the submission of new startup ideas.
- **`export-controls.tsx`**: Handles transforming the DOM (the card) into a downloadable image.
- **`editable-field.tsx`**: Wraps fields allowing inline AI regeneration.
- **`gallery-feed.tsx` & `history-feed.tsx`**: Components for displaying grids of past generations (from Supabase and LocalStorage respectively).

### `/layout`
Contains layout-specific structural components used to frame the main app.
- Could include headers, footers, and main container wrappers.

## Utilities (Root of `/components`)
- `theme-provider.tsx`: Uses `next-themes` to inject dark/light mode functionality.
- `theme-selector.tsx`: Simple UI widget for toggling themes.
