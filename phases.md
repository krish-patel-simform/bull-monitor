# Project Phases: Universal BullMQ Dashboard

This document outlines the phased approach to building the standalone BullMQ dashboard.

## Phase 1: Foundation & Direct Connection
**Goal:** Establish the core real-time architecture and the premium visual language.

- **Stack Setup:** Initialize Next.js + Tailwind CSS.
- **Manual Connection:** Build a UI to connect to a single, explicitly named BullMQ queue via a Redis URL.
- **Real-time Pipeline:** Implement Server-Sent Events (SSE) to stream job lifecycle events (`waiting`, `active`, `completed`, `failed`).
- **Premium UI:** Design and build the core dashboard view (job counts, live event feed, state columns) with a high-end aesthetic.

## Phase 2: Multi-Project & Queue Discovery
**Goal:** Transform the dashboard into a universal tool that works seamlessly across all projects without manual queue entry.

- **Queue Discovery:** Implement backend logic to scan Redis keys (e.g., `KEYS bull:*`) to automatically discover all active BullMQ queues on a given Redis instance.
- **Multiple Connections:** Allow users to save multiple Redis connection profiles (e.g., "Project A Staging", "Project B Production").
- **Sidebar Navigation:** Build a sleek sidebar to easily switch between discovered queues and projects.
- **Aggregated View:** (Optional) Create a master view showing the health and throughput of all queues simultaneously.

## Phase 3: Advanced Operations & Analytics
**Goal:** Move beyond monitoring to active management and historical insights.

- **Job Management:** Add functionality to retry failed jobs, remove stalled jobs, or pause/resume entire queues directly from the UI.
- **Job Payload Inspection:** Allow users to click on individual jobs to inspect their input `data`, `returnvalue`, and `stacktrace` (for failed jobs).
- **Historical Charts:** Implement time-series charts (e.g., jobs processed per minute/hour) to visualize queue throughput over time.
- **Rate Limiting/Throttling UI:** Visual indicators if a queue is being throttled or rate-limited.
