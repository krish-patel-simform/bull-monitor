import { Queue, QueueEvents } from "bullmq";
import { Redis } from "ioredis";

//create redis instance
const redisInstance = new Redis({
  host: "127.0.0.1",
  port: 6379,
  maxRetriesPerRequest: null,
  offlineQueue: false,
});

//create an Queue with given name

export const queue = new Queue("test-queue", {
  connection: redisInstance,
});

export const queueEvent = new QueueEvents("test-queue", {
  connection: redisInstance,
});
