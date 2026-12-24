
import { Ratelimit } from "@upstash/ratelimit";
import { redis } from "@/lib/redis";

export const contactRateLimit = new Ratelimit({
    redis,

    limiter: Ratelimit.slidingWindow(5, "10 m"),

    analytics: false,

    prefix: "portfolio:contact",

    timeout: 0,
});
