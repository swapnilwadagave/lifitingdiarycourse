# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## IMPORTANT: Coding Standards

**IMPORTANT**: When generating any code, ALWAYS first refer to the relevant documentation files within the `/docs` directory to understand existing patterns, conventions, and best practices before implementation:

-/docs/ui.md
-/docs/data-fetching.md

## Commands

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Architecture

This is a Next.js 16 app using the App Router (`src/app/`), React 19, TypeScript, and Tailwind CSS v4.

- `src/app/layout.tsx` — root layout with Geist fonts and global CSS
- `src/app/page.tsx` — home page (currently the default Next.js starter)
- `src/app/globals.css` — global styles (Tailwind base)

New routes go in `src/app/` following Next.js App Router conventions (folders with `page.tsx`). Shared components should live in `src/components/` (create as needed).
