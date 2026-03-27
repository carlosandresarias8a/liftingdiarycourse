# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A Next.js 16.2.1 application using React 19, TypeScript, and Tailwind CSS v4 with Clerk authentication integration.

## Development Commands

```bash
npm run dev    # Start development server at http://localhost:3000
npm run build  # Build for production
npm start      # Start production server
npm run lint   # Run ESLint
```

## Key Technologies

### Next.js 16 (App Router)
- Uses App Router exclusively (no Pages Router)
- **IMPORTANT**: This version has breaking changes from older Next.js versions. Check `node_modules/next/dist/docs/` for current API documentation before writing code
- Routes defined in `src/app/` directory structure
- Server Components by default (use `"use client"` directive for client components)

### Clerk Authentication (v7.0.6)
- `ClerkProvider` wraps the entire app in `src/app/layout.tsx`
- Authentication UI components available: `SignInButton`, `SignUpButton`, `UserButton`, `Show`
- Middleware configured in `src/proxy.ts` using `clerkMiddleware()`
- Matcher configuration excludes static assets and applies to API/TRPC routes

### TypeScript
- Strict mode enabled
- Path alias: `@/*` → `./src/*`
- Target: ES2017

### Tailwind CSS v4
- Uses new PostCSS-based architecture (`@tailwindcss/postcss`)
- CSS defined in `src/app/globals.css` with `@import "tailwindcss"` and `@theme inline` syntax
- **NOTE**: This is different from Tailwind v3 config syntax

### Styling
- Geist font family loaded via `next/font/google` in layout
- CSS variables for theming (`--background`, `--foreground`)
- Dark mode support via `prefers-color-scheme`

## Architecture

```
src/
├── app/              # App Router directory
│   ├── layout.tsx    # Root layout with ClerkProvider and fonts
│   ├── page.tsx      # Home page
│   └── globals.css   # Global styles with Tailwind
└── proxy.ts          # Clerk middleware configuration
```

## ESLint Configuration

Uses flat config format (`eslint.config.mjs`) with:
- `eslint-config-next/core-web-vitals`
- `eslint-config-next/typescript`

@AGENTS.md
