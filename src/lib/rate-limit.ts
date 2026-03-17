const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;
const MAX_PER_HOUR = 3;
const MAX_PER_DAY = 10;

interface RateLimitEntry {
  timestamps: number[];
}

const store = new Map<string, RateLimitEntry>();

// Clean old entries periodically
setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of store.entries()) {
    entry.timestamps = entry.timestamps.filter((t) => now - t < DAY_MS);
    if (entry.timestamps.length === 0) {
      store.delete(key);
    }
  }
}, 5 * 60 * 1000);

// Private/reserved IP ranges to block
const PRIVATE_IP_PATTERNS = [
  /^10\./,
  /^172\.(1[6-9]|2\d|3[01])\./,
  /^192\.168\./,
  /^127\./,
  /^0\./,
  /^169\.254\./,
  /^fc00:/i,
  /^fd/i,
  /^fe80:/i,
  /^::1$/,
];

function isPrivateUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    const hostname = parsed.hostname;
    if (
      hostname === "localhost" ||
      PRIVATE_IP_PATTERNS.some((p) => p.test(hostname))
    ) {
      return true;
    }
  } catch {
    // If URL parsing fails, don't block
  }
  return false;
}

export function checkRateLimit(ip: string): {
  allowed: boolean;
  remaining: { hour: number; day: number };
  message?: string;
} {
  const now = Date.now();
  const entry = store.get(ip) || { timestamps: [] };

  // Clean old timestamps
  entry.timestamps = entry.timestamps.filter((t) => now - t < DAY_MS);

  const hourTimestamps = entry.timestamps.filter((t) => now - t < HOUR_MS);
  const dayTimestamps = entry.timestamps;

  if (hourTimestamps.length >= MAX_PER_HOUR) {
    return {
      allowed: false,
      remaining: {
        hour: 0,
        day: MAX_PER_DAY - dayTimestamps.length,
      },
      message: `Rate limit exceeded. You can generate ${MAX_PER_HOUR} documents per hour. Please try again later.`,
    };
  }

  if (dayTimestamps.length >= MAX_PER_DAY) {
    return {
      allowed: false,
      remaining: { hour: 0, day: 0 },
      message: `Daily limit exceeded. You can generate ${MAX_PER_DAY} documents per day. Please try again tomorrow.`,
    };
  }

  // Record this request
  entry.timestamps.push(now);
  store.set(ip, entry);

  return {
    allowed: true,
    remaining: {
      hour: MAX_PER_HOUR - hourTimestamps.length - 1,
      day: MAX_PER_DAY - dayTimestamps.length - 1,
    },
  };
}

export { isPrivateUrl };
