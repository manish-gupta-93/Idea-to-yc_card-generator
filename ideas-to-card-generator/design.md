# Design Documentation: StartupCard.io

This document outlines the design system, styles, and layout architecture of the StartupCard.io application.

## 1. Design Philosophy
StartupCard.io follows a **modern, minimalist, and high-fidelity** aesthetic. It leverages glassmorphism, subtle gradients, and fluid animations to create a premium "SaaS" feel. The design is centered around the "Startup Card" itself, which acts as the primary visual artifact.

## 2. Visual Identity

### Color Palette
The application uses **OKLCH** color space for better perceptual uniformity and vibrant colors.
- **Primary**: `oklch(0.65 0.12 45)` (A warm, energetic orange/coral tone)
- **Background**: `oklch(0.98 0.01 80)` (Light mode) / `oklch(0.15 0.01 260)` (Dark mode)
- **Foreground**: `oklch(0.2 0.01 260)` (Light mode) / `oklch(0.96 0.01 80)` (Dark mode)
- **Accents**: Subtle use of `destructive` (reds) for problem statements and `secondary` for neutral elements.

### Typography
- **Sans-serif**: Geist Sans (Primary font for headings and body)
- **Monospace**: Geist Mono (Used for technical or secondary data)
- **Headings**: Bold, tracking-tight, with large font sizes (up to `7xl` for hero titles).

### Effects & Textures
- **Glassmorphism**: `.glass` and `.glass-dark` utilities provide backdrop-blur (20px+) and semi-transparent backgrounds.
- **Noise Texture**: A global SVG noise filter is applied to the `body::before` element at low opacity (0.02) to add organic depth.
- **Gradients**: 
  - Background radial gradients at corners.
  - Text gradients (`text-gradient`, `text-gradient-primary`) using `bg-clip-text`.

## 3. Layout Architecture

### Global Structure
- **Root Layout**: A flexbox column container (`min-h-full flex flex-col`).
- **Navbar**: Fixed-height header with navigation and theme switching.
- **Main Content**: `flex-1` area with top padding to account for the navbar.
- **Footer**: Standard site footer.

### Key Sections
1. **Hero Section**: Full-viewport height (`min-h-[calc(100dvh-6rem)]`) centered layout.
2. **Startup Card**: A centered, max-width (`max-w-3xl`) card component.
3. **Feeds**: History and Gallery feeds use grid layouts for displaying multiple cards.

## 4. Component Design: The Startup Card

The `StartupCard` is the centerpiece of the application.
- **Container**: `Card` component from Shadcn UI, customized with `rounded-3xl`, `backdrop-blur-2xl`, and `shadow-xl`.
- **Interactivity**: 
  - Hover state: `hover:shadow-2xl hover:-translate-y-2` with a 500ms transition.
  - Framer Motion: Staggered entry animations for card children.
- **Sections**:
  - **Header**: Large typography for the startup name, badges for category and status.
  - **Content**: Two-column grid for Problem/Solution and Target Audience/Market Sentiment.
  - **Footer**: Four-column (mobile-responsive) grid for metrics (Competitors, Vibe Score) and a shareable one-liner.

## 5. Design System & Tooling
- **Framework**: Next.js 15 with React 19.
- **Styling**: Tailwind CSS 4.0 (using `@theme inline` for variables).
- **Components**: Shadcn UI (Radix UI primitives).
- **Animations**: Framer Motion for layout transitions and micro-interactions.
- **Icons**: Lucide React.
- **Theming**: `next-themes` for seamless Light/Dark mode switching.

## 6. Responsive Design
- **Mobile-First**: Layouts stack vertically on small screens (e.g., Card Footer grid changes from 2 to 4 columns).
- **Fluid Typography**: Uses responsive font sizes (`text-5xl md:text-7xl`).
- **Adaptive Spacing**: Padding and margins scale based on screen size using Tailwind's responsive modifiers.
