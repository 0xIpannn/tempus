import { Redis } from "ioredis";

const REDIS_URL: string =
  (process.env.REDIS_URL as string) || "redis://localhost:6379";

const redis = new Redis(REDIS_URL);

redis.on("connect", () => {
  console.log("Redis succesfully connected.");
});

redis.on("error", (err) => {
  console.log("Redis error: ", err);
});

export default redis;
