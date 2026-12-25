export interface D1PreparedStatementLike {
  bind(...values: unknown[]): D1PreparedStatementLike;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
  run(): Promise<unknown>;
}

export interface D1DatabaseLike {
  prepare(query: string): D1PreparedStatementLike;
}

/**
 * Resolves the Cloudflare D1 database binding cleanly in Workers / OpenNext dev,
 * returning null only when running in pure Node local/test mode.
 */
export async function resolveD1Database(): Promise<D1DatabaseLike | null> {
  try {
    const cf = await import("@opennextjs/cloudflare");
    const ctx = await cf.getCloudflareContext({ async: true });
    const env = ctx?.env as { DB?: D1DatabaseLike } | undefined;
    return env?.DB ?? null;
  } catch {
    return null;
  }
}

/**
 * Resolves a runtime environment variable or Wrangler secret across both
 * Cloudflare Workers (`ctx.env`) and Node/local `.env.local` (`process.env`).
 */
export async function getRuntimeEnv(key: string): Promise<string | undefined> {
  try {
    const cf = await import("@opennextjs/cloudflare");
    const ctx = await cf.getCloudflareContext({ async: true });
    const envRecord = ctx?.env as Record<string, unknown> | undefined;
    const raw = envRecord?.[key];
    if (typeof raw === "string" && raw.trim().length > 0) {
      return raw.trim();
    }
  } catch {
    // Fallback to process.env outside Cloudflare Worker runtime
  }

  const processVal = process.env[key];
  if (typeof processVal === "string" && processVal.trim().length > 0) {
    return processVal.trim();
  }
  return undefined;
}
