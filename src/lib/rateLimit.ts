// A small in-memory rate limit for the public API routes (the forms, the error reporter), one per route on this
// single server. Each visitor address keeps the times of its recent calls. When too many addresses are stored, the
// ones that have gone quiet are dropped first, then those under their limit, never everyone at once: a flood from many
// addresses must not reset the count of the visitor who is being limited.

export type RateLimiter = (key: string, now: number) => boolean;

export function createRateLimiter({ limit, windowMs, maxKeys = 5000 }: { limit: number; windowMs: number; maxKeys?: number }): RateLimiter {
  const recent = new Map<string, number[]>();

  const evict = (now: number) => {
    for (const [key, times] of recent) {
      if (recent.size <= maxKeys) return;
      if (times.every((t) => now - t >= windowMs)) recent.delete(key);
    }
    // Still full: drop the keys not at their limit, longest unused first (a Map keeps insertion order, and every call
    // re-inserts its key), so an address being limited stays limited. Only then the oldest of the rest.
    for (const [key, times] of recent) {
      if (recent.size <= maxKeys) return;
      if (times.filter((t) => now - t < windowMs).length < limit) recent.delete(key);
    }
    for (const key of recent.keys()) {
      if (recent.size <= maxKeys) return;
      recent.delete(key);
    }
  };

  return (key, now) => {
    const times = (recent.get(key) ?? []).filter((t) => now - t < windowMs);
    recent.delete(key);
    if (times.length >= limit) {
      recent.set(key, times);
      return false;
    }
    times.push(now);
    recent.set(key, times);
    if (recent.size > maxKeys) evict(now);
    return true;
  };
}

// The visitor's address. nginx sets X-Real-IP to the connecting address on every request (a value the visitor sends
// is overwritten), so it comes first.
export function clientAddress(headers: Headers): string {
  return headers.get("x-real-ip") ?? headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
}
