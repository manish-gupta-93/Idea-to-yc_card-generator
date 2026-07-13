# Supabase Directory

This directory contains external database configurations and migrations needed for the backend functionality of the Idea to Startup Card Generator, specifically enabling the "Gallery Showcase" of user-generated cards.

## Contents

- **`/migrations`**: Contains the raw SQL migration files defining the Supabase schema. When a developer hooks up a new remote Supabase project, executing these SQL scripts against the remote Postgres database ensures the tables (like the `cards` table for the public gallery) match the application's types.

If modifying the backend schema, always define changes via migrations here to maintain environment consistency.
