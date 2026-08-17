import { Queue, QueueEvents } from "bullmq";
import { Redis } from "ioredis";

//create redis instance
const redisInstance = new Redis({
  host: "127.0.0.1",
  port: 6379,
  maxRetriesPerRequest: null,
  offlineQueue: false,
});

// redisInstance listener for thr connected successfully
redisInstance.on("error", (error) => {
  console.log("[redisInstance] fail to connect :", error);
  process.exit(1);
});

redisInstance.on("connecting", () => {
  console.log("[redisInstance] connecting to the redis server");
});

redisInstance.on("connect", () => {
  console.log("[redisInstance] connection successfull");
});

//create an Queue with given name

export const queue = new Queue("test-queue", {
  connection: redisInstance,
});

export const queueEvent = new QueueEvents("test-queue", {
  connection: redisInstance,
});
