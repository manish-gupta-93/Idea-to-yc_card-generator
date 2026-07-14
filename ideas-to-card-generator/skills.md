# Technical Skills & Stack: StartupCard.io

This document details the technical expertise, libraries, and architectural patterns used in the StartupCard.io project.

## 1. Core Frameworks & Languages
- **TypeScript**: Used throughout the project for type safety and improved developer experience.
- **Next.js 15 (App Router)**: The foundation of the application, utilizing Server Components, API Routes, and optimized client-side rendering.
- **React 19**: Leveraging the latest React features for UI components and state management.

## 2. AI & LLM Integration
- **Vercel AI SDK (`ai`)**: Used to orchestrate interactions with Large Language Models.
- **OpenAI Integration (`@ai-sdk/openai`)**: Specifically utilizing `gpt-4o-mini` for cost-effective yet high-quality content generation.
- **Structured Outputs**: Using `generateObject` with **Zod** schemas to ensure the AI returns consistent, type-safe JSON data for the startup cards.

## 3. Frontend & UI Engineering
- **Tailwind CSS 4.0**: Utilizing the latest version of Tailwind for utility-first styling, including the new `@theme` configuration.
- **Shadcn UI**: A collection of re-usable components built on top of **Radix UI** primitives.
- **Framer Motion**: Powering complex animations, staggered entry effects, and smooth layout transitions.
- **Lucide React**: Providing a consistent and modern icon set.
- **Next-Themes**: Implementing seamless light/dark mode switching with system preference detection.

## 4. Backend & Infrastructure
- **Next.js API Routes**: Handling the generation logic and rate limiting.
- **Upstash Redis & Ratelimit**: Implementing sliding-window rate limiting to prevent API abuse and manage costs.
- **Supabase**: Integrated for potential database needs and authentication (configured in `lib/supabase`).
- **Local Storage Persistence**: Custom hooks and utilities (`lib/storage.ts`) for saving user sessions and history locally.

## 5. Specialized Utilities
- **html-to-image**: Used for the "Export as Image" feature, allowing users to download their generated cards for social sharing.
- **Zod**: Used for both AI schema definition and runtime validation of API requests.
- **clsx & tailwind-merge**: Standard utilities for dynamic and conflict-free CSS class management.

## 6. Architectural Patterns
- **Feature-Based Directory Structure**: Components are organized by feature (e.g., `components/features/startup-card.tsx`) rather than just by type.
- **Client/Server Component Separation**: Strategic use of `"use client"` directives to optimize the bundle size and SEO.
- **Responsive Design Patterns**: Mobile-first development using Tailwind's responsive modifiers and fluid typography.
