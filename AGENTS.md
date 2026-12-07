<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project Engineering Rules

1. **File Size Limit**: Every source file must stay at or below 400 lines. Split large modules into focused files under `src/`.
2. **Return Statement Limit**: Every function or method must have at most 3 `return` statements. Prefer early normalization or lookup tables over branching returns.
3. **Directory Structure**:
   - `app/`: Next.js App Router pages, layouts, and error boundaries (`error.tsx`, `global-error.tsx`, `not-found.tsx`).
   - `src/types/`: Shared TypeScript interfaces and types.
   - `src/data/`: Static structured datasets (kecamatan table, potential sectors, map geometry).
   - `src/lib/`: Pure utility functions (filtering, formatting, navigation helpers, security validation).
   - `src/components/`: Reusable UI primitives (`Navbar.tsx`, `PopReveal.tsx`, `SiteFooter.tsx`, `Icons.tsx`).
   - `src/features/`: Domain-specific feature modules (`landing/`, `map/`).
   - `tests/`: Automated unit and component tests mirroring `src/` and `app/`.
4. **Copy & Formatting Rules**:
   - Do not use em dash characters anywhere in UI copy, docs, or comments.
   - Do not use decorative AI emojis in UI or documentation.
   - Keep fallback and error messages concise, direct, and factual.
5. **Verification Gate**: Run `npx tsc --noEmit`, `npm run lint`, and `npm run test:coverage` before considering any change complete.
