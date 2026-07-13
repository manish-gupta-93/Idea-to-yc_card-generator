# UI Components (shadcn/ui)

This directory is an automated or manual drop-zone for UI primitives, mostly structured around the **shadcn/ui** ecosystem and standard Radix UI headless components.

## Philosophy
These components are meant to be **purely presentational**. 

They rely on `class-variance-authority` (cva) for variants structure, and `tailwind-merge` / `clsx` (often imported as `cn` from `lib/utils`) to allow arbitrary Tailwind class injection without conflicts.

**Do not add business logic to these files.** Any interaction with application-level API routes, `localStorage`, or complex state should be pushed up to the components in `/components/features`.
