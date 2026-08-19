# Next Phase Implementation Plan: Multi-Project & Queue Discovery Logic

This document outlines the detailed implementation plan for the **next phase** of the BullMQ dashboard. Based on our latest discussion, this plan is divided into Backend Logic, UI Architecture (for you to learn and build), and Styling (for me to handle).

## 1. Backend: Connection Management & Dynamic Redis (`lib/redis.ts`)

*Why a Connection Manager instead of just a simple function?*
In Next.js, API routes and server actions can be called hundreds of times. If we use a simple function that creates a `new Redis(url)` every time, we will quickly open too many TCP connections to the Redis server, causing a "too many connections" error and crashing the app. Furthermore, in Next.js development mode, Hot Module Replacement (HMR) re-runs files constantly. Without caching the connection globally, old connections "leak" in memory. A Connection Manager (or connection pool) checks if a connection for a specific URL already exists and reuses it, which is a critical backend design pattern for scalability and stability.

- **[NEW] `lib/redis.ts`**:
  - Implement a `ConnectionManager` class or a cache (using `globalThis` for dev mode) to store and reuse `Redis` instances based on the connection string.
  - Provide a function `getRedisClient(connectionString: string)` to retrieve or create a connection.

- **[NEW] `lib/discovery.ts`**:
  - Implement `discoverQueues(redisClient: Redis): Promise<string[]>` using the Redis `SCAN` command to find all active BullMQ queues automatically.

- **[MODIFY] `lib/bullmq.ts` & `lib/actions.ts`**:
  - Transition from a static hardcoded queue to dynamic instantiation: `getQueue(queueName, connectionString)`.
  - Update all server actions to accept `connectionString` and `queueName`.

## 2. UI Architecture & Design Patterns (Your Task)

To help you learn modern React architecture, you will build out the structural components and state logic. Here is the architectural pattern we will follow:

**A. State Management (Global vs Local)**
We need to track the user's current Redis Connection and their Selected Queue. 
- *Pattern to learn*: **React Context** (or Zustand). You should create a `RedisContext` that wraps the app, providing the `activeConnectionUrl` and a function to update it to all child components.

**B. Component Pattern: Container & Presentational**
Separate your logic from your UI rendering:
1. **Container Components** (e.g., `QueueListContainer`): These components call the Server Actions (`getInitJobCount`, `discoverQueues`), manage loading/error states, and hold no HTML layout.
2. **Presentational Components** (e.g., `QueueList`): These just take `props` (like `queues={['queue1', 'queue2']}`) and render the elements. 

**C. Recommended Component Tree**:
- `ConnectionManager`: A form to input and save the Redis URL (saves to `localStorage` and Context).
- `DashboardLayout`:
  - `Sidebar`: Uses `discoverQueues` action to list all queues. Clicking one updates the `selectedQueue` state.
  - `QueueView`: The main area. Listens to `selectedQueue` and fetches the job details and metrics using the updated server actions.

## 3. Styling & Aesthetics (My Task)

You don't want to waste time on CSS, so I will handle 100% of the styling. 
Once you have the logic and raw structural components working:
- I will apply a premium, modern design system.
- I will implement dark mode, glassmorphism, dynamic hover effects, and micro-animations.
- I will ensure responsive layouts using TailwindCSS or vanilla CSS as requested.

## Verification & Next Steps

1. **Review**: Let me know if this architectural split makes sense!
2. **Action**: If approved, we will start by creating the `lib/redis.ts` Connection Manager and then you can begin setting up the React Context for the UI.
