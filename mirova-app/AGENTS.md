<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

## Mirova project rules

### Scope
- UI/design only: no backend, database, auth logic or API calls. Mock data + in-memory React state.

### Stack
- Next.js App Router, TypeScript strict, Tailwind, shadcn/ui.
- Allowed extras: lucide-react, next-themes, sonner, @dnd-kit/core + @dnd-kit/sortable (board only), tw-animate-css, date-fns (individual imports only).
- NOT allowed: chart libraries, framer-motion, react-hook-form, zod, moment, lodash, other UI kits. Charts are hand-made SVG/CSS.

### Structure
- `app` (routing only, ~10 line files) -> `views` -> `features` -> `shared`.
- Imports go one way only. Features never import other features. `shared` never imports `features`.
- Use the `@/` alias. Barrels (`index.ts`) only at view/feature level; shadcn imported by direct path.

### Components
- One component per file, PascalCase, max ~150 lines, typed props, no `any`.
- Repeated UI goes to `shared/components/common`. Config-driven UI lives in `shared/constants`.
- Server components by default; `"use client"` only on the smallest interactive leaf.

### Performance
- Small bundle, CSS animations over JS, no heavy blur/shadows, `React.memo` on list items.
- Keep drag state local to the board. Max ~15 applications and ~10 events in mock data.

### Design
- Violet/indigo brand, deep indigo sidebar, rounded-2xl cards, oklch CSS variables, no hex in components, dark mode everywhere, mobile-first, accessible.
- Status colors: Saved=gray, Applied=blue, Replied=violet, Interview=amber, Offer=green, Rejected=red.
- Company avatar = colored circle with the first letter. Fictional company names only.
- The mock user is a job seeker (e.g. "Aysel Quliyeva", role "Frontend developer"), not a designer.

### Hard constraints
- No Suspense, `loading.tsx`, `React.lazy`, `next/dynamic`, `useSearchParams`, `localStorage`/`sessionStorage`.
- If `cacheComponents` in `next.config.ts` causes errors, REPORT it to the user instead of adding Suspense.
- UI text in Azerbaijani; code, identifiers and comments in English.

### Workflow
- Ask the user before: installing packages, deleting/renaming files or folders, changing config files (`next.config.ts`, `tsconfig.json`, `package.json` scripts, eslint), changing folder structure or architecture, running `next build`/`next dev`/any command over ~60s, adding anything that conflicts with these rules, or choosing between two or more reasonable design options.
- Do not ask for: creating/editing components, types, constants and mock data inside the existing structure; styling/layout changes; small bug or TypeScript fixes; running `npx tsc --noEmit`.
- Safety on a slow machine: max ~5 files per sub-step batch, no bulk deletes or mass renames, no retrying long commands.
