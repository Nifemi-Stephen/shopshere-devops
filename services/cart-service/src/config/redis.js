import Redis from "ioredis";

let redis;

export function getRedisClient() {
    if (!redis) {

        redis = new Redis({
            host: process.env.REDIS_HOST,
            port: Number(process.env.REDIS_PORT),
        });

        redis.on("connect", () => {
            console.log("✅ Connected to Redis");
        });

        redis.on("ready", () => {
            console.log("🚀 Redis is ready");
        });

        redis.on("error", (error) => {
            console.error(error);
        });
    }

    return redis;
}