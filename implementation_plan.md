# Build a Universal Real-Time BullMQ Dashboard

This plan outlines the architecture for a standalone, premium real-time dashboard for BullMQ. This dashboard will be a dedicated Next.js application that you can use to monitor queues across all your projects.

## Architecture & Technology Stack

1. **Framework:** Next.js (App Router) for a full-stack, rapid development experience.
2. **Styling:** Tailwind CSS for fast, responsive, and highly customizable UI development.
3. **Visual Approach:** We will build a custom, premium interface from scratch. This ensures we achieve the highest quality aesthetics (e.g., modern dark mode, sleek typography, micro-animations, and dynamic real-time data charts) that out-of-the-box libraries like `@bull-board` might not provide.
4. **Real-Time Data:** Server-Sent Events (SSE) via Next.js Route Handlers to stream `waiting`, `active`, `completed`, and `failed` events from BullMQ's `QueueEvents`.

## Proposed Changes & Core Features (Phase 1)

For the initial implementation (Phase 1), we will focus on establishing a solid foundation:

1. **Standalone App Setup:**
   - Initialize a fresh Next.js project with Tailwind CSS.
   - Install `bullmq` and `ioredis`.

2. **Connection Management (Manual):**
   - Provide a UI or configuration to manually enter a Redis Connection URL and a Queue Name.
   - Connect to the specified Redis instance and instantiate a `QueueEvents` listener for that specific queue.

3. **Real-Time Streaming API (SSE):**
   - Create an API route (e.g., `/api/stream-queue`) that establishes an SSE connection.
   - Push live job events from the connected queue to the frontend.

4. **Premium Frontend UI:**
   - **Connection Screen:** A sleek modal/page to enter Redis and Queue details.
   - **Dashboard View:** A beautiful kanban-style or grid layout showing:
     - Real-time counts for Pending, Active, Completed, and Failed jobs.
     - A live-updating feed of job events.
     - Dynamic visual indicators (e.g., pulsing dots for active queues).

## Verification Plan
1. Start the Next.js application locally.
2. Enter the Redis credentials and queue name of an existing project.
3. Trigger jobs in that external project and verify that the dashboard instantly reflects the state changes without page reloads.

> [!NOTE]
> Please refer to the [phases.md](file:///home/krish.patel@simform.dom/.gemini/antigravity-ide/brain/2d8be0c5-f712-485a-b6f6-134b127a8eb2/phases.md) document for a detailed breakdown of how we will evolve this dashboard over time, including the automatic queue discovery you mentioned for Phase 2.
