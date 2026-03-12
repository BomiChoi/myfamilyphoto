# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server at localhost:3000
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

No test framework is configured yet.

## Architecture

**Next.js 15 App Router** project with:
- **React 19** + **TypeScript** (strict mode, `@/*` path alias)
- **Clerk** (`@clerk/nextjs`) for authentication — `ClerkProvider` wraps the app in [app/layout.tsx](app/layout.tsx), middleware lives in [proxy.ts](proxy.ts)
- **Tailwind CSS v4** for styling, configured via PostCSS

### Key files

- [app/layout.tsx](app/layout.tsx) — Root layout; renders auth UI (sign-in/up buttons or user profile) conditionally via Clerk's `<SignedIn>`/`<SignedOut>`
- [proxy.ts](proxy.ts) — Clerk middleware; protects routes and skips static assets
- [app/globals.css](app/globals.css) — Global styles with light/dark theme via CSS variables

### Environment

Clerk requires `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY` in `.env`.
