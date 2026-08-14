<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# 1. Master Architecture Overview
This project is a real-time BullMQ visualization dashboard built with Next.js (App Router), Strict TypeScript, Tailwind CSS, Redis, and BullMQ.

# 2. Dynamic Skill Routing Directives
- **UI & Frontend Tasks:** Whenever generating or editing components, layouts, pages, client states, or visual styles, READ AND STRICTLY ENFORCE the rules in `.agent/skills/ui-skill.md`.
- **Backend & Queue Tasks:** Whenever writing Redis connections, BullMQ queues, workers, `QueueEvents`, job listeners, or auto-discovery logic, READ AND STRICTLY ENFORCE the rules in `.agent/skills/backend-skill.md`.
- **Full-Stack Tasks:** Combine both skills without violating either domain's rules.

# 3. Global Enforcement Rules
- **ZERO** tolerance for `any` or `unknown` types anywhere in the project.
- Explicit return types are required on all functions, async handlers, and API routes.
- Validate all environment variables with Zod schemas.
