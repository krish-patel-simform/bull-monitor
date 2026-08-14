---
name: ui-skill
description: Rules for Frontend & UI development in Next.js
---

# UI & Frontend Skill Rules

## 1. Next.js (App Router) Standards
- Default to **React Server Components (RSC)**. Use `'use client'` strictly for interactivity or custom hooks.
- Stream async states using **Suspense boundaries**, dynamic imports, and visual loading skeletons.

## 2. Strict TypeScript Rules
- **STRICT PROHIBITION:** Never, under any circumstances, use `any` or `unknown`.
- Explicit interfaces/types for props, handlers, and custom hooks.
- Utilize generics, Zod type inference (`z.infer<typeof schema>`), and utility types (`Omit`, `Pick`, `Record`).
- Use custom type guards (`isType`) instead of unsafe type assertions (`as Type`).

## 3. Tailwind CSS & State Visuals
- Maintain a clean, modern dashboard design with dark/light mode support.
- Always merge dynamic Tailwind classes using a `cn()` helper (`clsx` + `tailwind-merge`).
- Use distinct, color-coded badges and containers for BullMQ job states (`active`, `waiting`, `completed`, `failed`, `delayed`, `paused`).
