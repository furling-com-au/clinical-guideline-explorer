# CLAUDE.md — Clinical Guideline Explorer

## Project Overview

A Next.js 15 web application for browsing, searching, and interacting with clinical practice guidelines. Built with the App Router, MDX content, and interactive clinical tools (calculators, decision trees, checklists). Deployed on Vercel in the Sydney (syd1) region.

## Quick Commands

```bash
npm run dev          # Start dev server (Turbopack)
npm run build        # Production build
npm run start        # Start production server
npm run lint         # ESLint checks
npm run test         # Run Jest test suite
npm run test:watch   # Tests in watch mode
```

## Tech Stack

- **Framework**: Next.js 15.4 (App Router) with React 19
- **Language**: TypeScript 5 (strict mode)
- **Styling**: Tailwind CSS 3.4 + PostCSS
- **Content**: MDX with gray-matter frontmatter, next-mdx-remote, remark-gfm
- **Diagrams**: Mermaid 11
- **Testing**: Jest 30 + React Testing Library + jest-axe (accessibility)
- **Linting**: ESLint 9 + Prettier 3.6 (with tailwindcss plugin)
- **Git hooks**: Husky (pre-commit runs `npm test`)
- **Analytics**: Vercel Analytics + Speed Insights

## Directory Structure

```
src/
├── app/                    # Next.js App Router (pages, layouts)
├── components/
│   ├── ui/                 # Reusable UI (SearchBar, GuidelineCard, Skeleton, ErrorBoundary)
│   ├── interactive/        # Clinical tools (Calculator, Checklist, DecisionTree, MermaidDiagram)
│   └── layout/             # Layout components (AppLayout, Navigation, GuidelineLayout, TableOfContents)
├── content/guidelines/     # MDX guideline files with YAML frontmatter
├── lib/                    # Utilities, MDX processing, guideline data helpers
│   ├── guidelines.ts       # Data access (getAllGuidelines, getGuidelineBySlug, searchGuidelines)
│   ├── mdx.ts              # MDX parsing (parseMDXFile, extractTableOfContents)
│   └── utils.ts            # Helpers (cn, formatDate, debounce, generateHeadingId)
└── types/                  # TypeScript type definitions (index.ts, lib/types.ts)
```

## Code Conventions

### TypeScript Rules (enforced by ESLint)

- **Explicit return types required** on all functions (`@typescript-eslint/explicit-function-return-type: error`)
- **No `any` types** (`@typescript-eslint/no-explicit-any: error`)
- **No unused variables** (`@typescript-eslint/no-unused-vars: error`)
- **No default exports** (`import/no-default-export: error`) — use named exports
- **Import ordering enforced** (`import/order: error`)
- **No console.log** — only `console.warn` and `console.error` are allowed

### Formatting (Prettier)

- Single quotes, semicolons, 2-space indent, 100-char print width
- Trailing commas (es5), arrow parens always
- Tailwind class sorting via prettier-plugin-tailwindcss

### Component Patterns

- Functional components with hooks (no class components)
- `'use client'` directive required on interactive/stateful components
- Props defined via TypeScript interfaces
- Error boundaries wrap interactive components (Calculator, DecisionTree, Checklist, MermaidDiagram)
- Tailwind utility classes composed with `cn()` from `@/lib/utils` (clsx + tailwind-merge)

### File Naming

- Components: `PascalCase.tsx` (e.g., `GuidelineCard.tsx`)
- Utilities/libs: `camelCase.ts` (e.g., `guidelines.ts`)
- Tests: `__tests__/ComponentName.test.tsx`
- MDX content: `kebab-case.mdx`

## Path Alias

`@/*` maps to `./src/*` — use `@/components/ui/SearchBar` not relative paths.

## Testing

- Test files live in `__tests__/` directories alongside source
- Test pattern: `**/__tests__/**/*.test.ts(x)`
- Mermaid is mocked in tests (`src/__mocks__/mermaid.js`)
- Test timeout: 30 seconds
- Accessibility testing with jest-axe is included
- Pre-commit hook runs the full test suite — tests must pass before committing

### Running Tests

```bash
npm test              # All tests
npm run test:watch    # Watch mode
```

## Content (Guidelines)

MDX files in `src/content/guidelines/` with required frontmatter:

```yaml
---
title: "Guideline Title"
summary: "Brief description"
tags: ["Emergency", "Pediatrics"]
lastUpdated: "2024-01-01"
version: "1.0"
category: "Emergency" | "Pediatrics" | "General" | "Specialty"
---
```

Interactive MDX components available: `Calculator`, `Checklist`, `DecisionTree`, `MermaidDiagram`.

## Deployment

- Platform: Vercel (standalone output)
- Region: syd1 (Sydney)
- Build: `npm run build` (ESLint disabled during build)
- Image optimization: WebP + AVIF
- Environment: `NEXT_PUBLIC_SITE_URL=https://ppg.justinwong.io`

## State Management

No external state library. Uses React hooks (useState, useCallback, useEffect) and server components with Suspense boundaries. Search and filtering are client-side.
