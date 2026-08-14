---
name: backend-skill
description: Rules for Backend, Redis & BullMQ
---

# Backend, Redis & BullMQ Skill Rules

## 1. BullMQ Architecture & Lifecycle
- Define explicit TypeScript interfaces for Queue payloads and job return results (NO `any`/`unknown`).
- Implement full event listening via `QueueEvents` (`completed`, `failed`, `progress`, `stalled`, `cleaned`) to supply real-time dashboard telemetry.
- Enforce queue reliability strategies: exponential backoff retries, a dead-letter strategy, and sandboxed job processors.

## 2. Redis & Connection Management
- Use separate `ioredis` instances for `Worker` and `QueueEvents` to prevent blocking operations.
- Implement non-blocking `SCAN` commands with `bull:*` prefixes for multi-queue auto-discovery. **Prohibit the use of `KEYS *`**.

## 3. Resilience & Production Safety
- Ensure graceful shutdown handlers (`SIGTERM`/`SIGINT`) are in place to drain queues and safely disconnect Redis pools.
- Use structured logging tagged with Job IDs for precise cross-service tracking.
