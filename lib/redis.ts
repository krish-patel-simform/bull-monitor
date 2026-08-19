import { Redis } from "ioredis";

// used the globalThis

const globalForRedis = globalThis as unknown as {
  redisCache: Map<string, Redis>;
};

const redisCache = globalForRedis.redisCache ?? new Map<string, Redis>();

// init there is no redisCache inside the globalThis so set it again only for the production mode
if (process.env.NODE_ENV !== "production") {
  globalForRedis.redisCache = redisCache;
}

export function getRedisClient(url: string) {
  if (redisCache.has(url)) {
    return redisCache.get(url);
  } else {
    const redisInstance = new Redis(url, {
      offlineQueue: false,
      maxRetriesPerRequest: null,
    });
    redisCache.set(url, redisInstance);

    return redisInstance;
  }
}
