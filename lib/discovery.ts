import { Redis } from "ioredis";

export async function discoveryQueue(redisConnection: Redis) {
  // then scan this connetion for now

  let cursor = "0";

  const queueNames = new Set<string>();
  do {
    const pattern = "bull:*:meta";
    const [nextCursor, keys] = await redisConnection.scan(
      cursor,
      "MATCH",
      pattern,
      "COUNT",
      100,
    );

    cursor = nextCursor;
    keys.forEach((key) => {
      const parts = key.split(":");
      if (parts.length >= 3) {
        queueNames.add(parts[1]);
      }
    });
  } while (cursor !== "0");

  return Array.from(queueNames);
}
