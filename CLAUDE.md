# MedRead

Medical report reader webapp. Users upload PDF blood test reports; the app uses the Claude API to explain every value in plain English with visual gauges.

## Tech Stack

- **Next.js 15** — App Router (no Pages Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Supabase** — auth, database, file storage
- **Claude API** — report analysis and plain-English explanations

## Key Commands

```bash
npm run dev      # Start dev server on port 3000
npm run build    # Production build
npm run lint     # Run ESLint
```

## Project Structure

```
app/
  api/           # API routes (route.ts files)
  dashboard/
  reports/
  upload/
  layout.tsx
  page.tsx
components/
  ui/            # Primitive UI components
  layout/        # Nav, sidebar, header
  reports/       # Report cards, viewers, gauges
lib/             # Supabase client, Claude client, helpers
types/           # Shared TypeScript interfaces
```

## Conventions

- Always use the **App Router** pattern (`app/` directory, `layout.tsx`, `page.tsx`, `route.ts`)
- Components go in `/components`
- API routes go in `/app/api/`
- Use `lib/` for external client setup (Supabase, Claude SDK) and shared utilities
- Use `types/` for shared TypeScript interfaces — never inline complex types in components
- Prefer **Server Components** by default; add `"use client"` only when needed (interactivity, hooks, browser APIs)
- Use Tailwind utility classes directly — no CSS modules or styled-components
