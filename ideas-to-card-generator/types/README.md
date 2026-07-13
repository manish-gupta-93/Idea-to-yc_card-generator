# Types Directory

Contains global TypeScript declarations and shared interfaces utilized across the frontend and API routes.

## Contents

- **`database.types.ts`**: The auto-generated or manually maintained Supabase database types. These types allow pure end-to-end typed queries when using the Supabase Javascript client. By importing from this file, developers gain strong typing on tables like `cards` instead of retrieving raw `any` objects from Postgres.

Any structural DTOs, interface extensions, or complex payload shapes shared between API responses and frontend components should be housed in this directory.
