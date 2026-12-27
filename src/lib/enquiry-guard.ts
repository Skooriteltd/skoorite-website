import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { DEFAULT_POW_DIFFICULTY, verifyPow } from "./contact-pow.ts";

export const MIN_DWELL_MS = 3_000;
export const MAX_TOKEN_AGE_MS = 2 * 60 * 60 * 1_000;
export const MAX_MESSAGE_LINKS = 2;

const IP_WINDOW_MS = 15 * 60 * 1_000;
const IP_MAX_SUBMISSIONS = 3;
const EMAIL_WINDOW_MS = 30 * 60 * 1_000;
const EMAIL_MAX_SUBMISSIONS = 2;
const DUPLICATE_WINDOW_MS = 30 * 60 * 1_000;
const GLOBAL_WINDOW_MS = 60 * 1_000;
const GLOBAL_MAX_SUBMISSIONS = 20;
const MAX_TRACKED_KEYS = 5_000;

export type ChallengePayload = {
  iat: number;
  nonce: string;
  diff: number;
};

export type ShieldDecision =
  | { ok: true }
  | {
      ok: false;
      status: "rejected" | "rate_limited";
      reason:
        | "origin"
        | "honeypot"
        | "token_invalid"
        | "too_fast"
        | "token_expired"
        | "pow_invalid"
        | "nonce_replayed"
        | "spam_links"
        | "duplicate_content"
        | "rate_limited"
        | "turnstile_failed";
    };

export function sanitiseHeaderValue(value: string): string {
  let out = "";
  for (const char of value) {
    const code = char.charCodeAt(0);
    if (code >= 32 && code !== 127) {
      out += char;
    }
  }
  return out.trim();
}

export function resolveChallengeSecret(env: Record<string, string | undefined>): string {
  const dedicated = env.CONTACT_FORM_SECRET?.trim();
  if (dedicated) return dedicated;
  const resendKey = env.RESEND_API_KEY?.trim();
  if (resendKey) {
    return createHash("sha256").update(`skoorite-contact-shield:${resendKey}`).digest("hex");
  }
  const projectSeed = env.VERCEL_PROJECT_ID?.trim() || env.GROK_PROJECT_ID?.trim() || "skoorite-local-dev";
  return createHash("sha256").update(`skoorite-contact-shield:${projectSeed}`).digest("hex");
}

function signPayload(payloadB64: string, secret: string): string {
  return createHmac("sha256", secret).update(payloadB64).digest("base64url");
}

export function issueChallengeToken(options: {
  secret: string;
  now?: number;
  difficulty?: number;
}): { token: string; nonce: string; issuedAt: number; difficulty: number } {
  const issuedAt = options.now ?? Date.now();
  const difficulty = options.difficulty ?? DEFAULT_POW_DIFFICULTY;
  const nonce = randomBytes(16).toString("base64url");
  const payload: ChallengePayload = { iat: issuedAt, nonce, diff: difficulty };
  const payloadB64 = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sigB64 = signPayload(payloadB64, options.secret);
  return { token: `${payloadB64}.${sigB64}`, nonce, issuedAt, difficulty };
}

export function verifyChallengeToken(
  token: string,
  options: {
    secret: string;
    now?: number;
    minDwellMs?: number;
    maxAgeMs?: number;
  },
): { ok: true; payload: ChallengePayload } | { ok: false; reason: "token_invalid" | "too_fast" | "token_expired" } {
  if (!token || typeof token !== "string") return { ok: false, reason: "token_invalid" };
  const parts = token.split(".");
  if (parts.length !== 2) return { ok: false, reason: "token_invalid" };
  const [payloadB64, sigB64] = parts;
  if (!payloadB64 || !sigB64) return { ok: false, reason: "token_invalid" };

  const expectedSig = signPayload(payloadB64, options.secret);
  const actualBuf = Buffer.from(sigB64, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (actualBuf.length !== expectedBuf.length || !timingSafeEqual(actualBuf, expectedBuf)) {
    return { ok: false, reason: "token_invalid" };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));
  } catch {
    return { ok: false, reason: "token_invalid" };
  }

  if (
    !parsed ||
    typeof parsed !== "object" ||
    typeof (parsed as ChallengePayload).iat !== "number" ||
    typeof (parsed as ChallengePayload).nonce !== "string" ||
    typeof (parsed as ChallengePayload).diff !== "number"
  ) {
    return { ok: false, reason: "token_invalid" };
  }

  const payload = parsed as ChallengePayload;
  const now = options.now ?? Date.now();
  const minDwellMs = options.minDwellMs ?? MIN_DWELL_MS;
  const maxAgeMs = options.maxAgeMs ?? MAX_TOKEN_AGE_MS;
  const age = now - payload.iat;

  if (age < -5_000 || age > maxAgeMs) {
    return { ok: false, reason: "token_expired" };
  }
  if (age < minDwellMs) {
    return { ok: false, reason: "too_fast" };
  }

  return { ok: true, payload };
}

const URL_PATTERN = /\b(?:https?:\/\/|www\.)[^\s<>"')]+/gi;
const BARE_DOMAIN_PATTERN =
  /(?<![@\w.-])\b(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:com|net|org|io|co|ru|cn|xyz|top|info|biz|click|link|shop|online|site|me|app|dev|ng|uk|ai|gg|ly|to)\b(?![@\w])/gi;

export function countMessageLinks(message: string): number {
  const withoutEmails = message.replace(/[\w.+-]+@[a-z0-9-]+\.[a-z0-9.-]+/gi, " ");
  const urlMatches = withoutEmails.match(URL_PATTERN) ?? [];
  const withoutUrls = withoutEmails.replace(URL_PATTERN, " ");
  const bareMatches = withoutUrls.match(BARE_DOMAIN_PATTERN) ?? [];
  return urlMatches.length + bareMatches.length;
}

export function isSpamMessage(message: string): boolean {
  return countMessageLinks(message) > MAX_MESSAGE_LINKS;
}

function isValidHttpsOrigin(candidate: string): boolean {
  try {
    const parsed = new URL(candidate);
    return parsed.protocol === "https:" && parsed.origin === candidate && !parsed.username && !parsed.password;
  } catch {
    return false;
  }
}

function isAllowedOriginValue(
  origin: string | null,
  options: { production: boolean; stagingOrigin?: string; vercelUrl?: string },
): boolean {
  if (!origin) return false;
  if (
    origin === "https://skoorite.vercel.app" ||
    origin === "https://www.skoorite.com" ||
    origin === "https://skoorite.com"
  ) {
    return true;
  }
  if (options.stagingOrigin && origin === options.stagingOrigin && isValidHttpsOrigin(options.stagingOrigin)) {
    return true;
  }
  if (options.vercelUrl) {
    const vercelOrigin = options.vercelUrl.startsWith("https://")
      ? options.vercelUrl
      : `https://${options.vercelUrl}`;
    if (origin === vercelOrigin && isValidHttpsOrigin(vercelOrigin)) {
      return true;
    }
  }
  if (!options.production) {
    try {
      const parsed = new URL(origin);
      if (parsed.protocol === "http:" && (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1")) {
        return true;
      }
    } catch {
      return false;
    }
  }
  return false;
}

export function isAllowedRequestOrigin(options: {
  origin: string | null;
  referer?: string | null;
  secFetchSite?: string | null;
  production: boolean;
  stagingOrigin?: string;
  vercelUrl?: string;
}): boolean {
  if (options.secFetchSite) {
    const normalized = options.secFetchSite.trim().toLowerCase();
    if (normalized !== "same-origin" && normalized !== "same-site") {
      return false;
    }
  }
  if (options.origin) {
    return isAllowedOriginValue(options.origin, options);
  }
  if (options.referer) {
    try {
      const refererOrigin = new URL(options.referer).origin;
      return isAllowedOriginValue(refererOrigin, options);
    } catch {
      return false;
    }
  }
  return false;
}

export function extractClientIp(headers: Pick<Headers, "get">): string {
  const candidates = [
    headers.get("x-vercel-forwarded-for"),
    headers.get("x-forwarded-for"),
    headers.get("x-real-ip"),
  ];
  for (const raw of candidates) {
    if (!raw) continue;
    const first = raw.split(",")[0]?.trim();
    if (first && first.length <= 64) return first;
  }
  return "unknown";
}

export async function verifyTurnstileToken(options: {
  secretKey: string;
  token: string;
  remoteIp?: string;
  fetchImpl?: typeof fetch;
}): Promise<boolean> {
  if (!options.token.trim()) return false;
  const send = options.fetchImpl ?? fetch;
  try {
    const form = new URLSearchParams({
      secret: options.secretKey,
      response: options.token.trim(),
    });
    if (options.remoteIp && options.remoteIp !== "unknown") {
      form.set("remoteip", options.remoteIp);
    }
    const response = await send("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: form.toString(),
      signal: AbortSignal.timeout(5_000),
    });
    if (!response.ok) return false;
    const body = (await response.json()) as { success?: unknown };
    return body.success === true;
  } catch {
    return false;
  }
}

function pruneMapSize<K, V>(map: Map<K, V>) {
  while (map.size > MAX_TRACKED_KEYS) {
    const oldestKey = map.keys().next().value;
    if (oldestKey === undefined) break;
    map.delete(oldestKey);
  }
}

function recordSlidingWindow(
  store: Map<string, number[]>,
  key: string,
  now: number,
  windowMs: number,
  maxCount: number,
): boolean {
  const recent = (store.get(key) ?? []).filter((ts) => now - ts < windowMs && ts <= now);
  if (recent.length >= maxCount) {
    store.set(key, recent);
    return false;
  }
  recent.push(now);
  store.set(key, recent);
  pruneMapSize(store);
  return true;
}

export function createContactShield(config?: {
  ipMaxSubmissions?: number;
  ipWindowMs?: number;
  emailMaxSubmissions?: number;
  emailWindowMs?: number;
  duplicateWindowMs?: number;
  globalMaxSubmissions?: number;
  globalWindowMs?: number;
  minDwellMs?: number;
  maxAgeMs?: number;
}) {
  const ipMax = config?.ipMaxSubmissions ?? IP_MAX_SUBMISSIONS;
  const ipWindow = config?.ipWindowMs ?? IP_WINDOW_MS;
  const emailMax = config?.emailMaxSubmissions ?? EMAIL_MAX_SUBMISSIONS;
  const emailWindow = config?.emailWindowMs ?? EMAIL_WINDOW_MS;
  const duplicateWindow = config?.duplicateWindowMs ?? DUPLICATE_WINDOW_MS;
  const globalMax = config?.globalMaxSubmissions ?? GLOBAL_MAX_SUBMISSIONS;
  const globalWindow = config?.globalWindowMs ?? GLOBAL_WINDOW_MS;
  const minDwellMs = config?.minDwellMs ?? MIN_DWELL_MS;
  const maxAgeMs = config?.maxAgeMs ?? MAX_TOKEN_AGE_MS;

  const ipSubmissions = new Map<string, number[]>();
  const emailSubmissions = new Map<string, number[]>();
  const usedNonces = new Map<string, number>();
  const contentHashes = new Map<string, number>();
  let globalTimestamps: number[] = [];

  return {
    async evaluate(input: {
      origin: string | null;
      referer?: string | null;
      secFetchSite?: string | null;
      ip: string;
      email: string;
      message: string;
      website: string;
      companyUrl?: string;
      challengeToken: string;
      powSolution: string;
      turnstileToken?: string;
      turnstileSecretKey?: string;
      secret: string;
      production: boolean;
      stagingOrigin?: string;
      vercelUrl?: string;
      now?: number;
      fetchImpl?: typeof fetch;
    }): Promise<ShieldDecision> {
      const now = input.now ?? Date.now();

      if (
        !isAllowedRequestOrigin({
          origin: input.origin,
          referer: input.referer,
          secFetchSite: input.secFetchSite,
          production: input.production,
          stagingOrigin: input.stagingOrigin,
          vercelUrl: input.vercelUrl,
        })
      ) {
        return { ok: false, status: "rejected", reason: "origin" };
      }

      if (input.website.trim() || (input.companyUrl ?? "").trim()) {
        return { ok: false, status: "rejected", reason: "honeypot" };
      }

      const tokenCheck = verifyChallengeToken(input.challengeToken, {
        secret: input.secret,
        now,
        minDwellMs,
        maxAgeMs,
      });
      if (!tokenCheck.ok) {
        return { ok: false, status: "rejected", reason: tokenCheck.reason };
      }

      const powValid = await verifyPow(tokenCheck.payload.nonce, input.powSolution, tokenCheck.payload.diff);
      if (!powValid) {
        return { ok: false, status: "rejected", reason: "pow_invalid" };
      }

      // Prune expired nonces and block replay.
      for (const [nonce, expiresAt] of usedNonces) {
        if (expiresAt <= now) usedNonces.delete(nonce);
      }
      if (usedNonces.has(tokenCheck.payload.nonce)) {
        return { ok: false, status: "rejected", reason: "nonce_replayed" };
      }

      if (isSpamMessage(input.message)) {
        return { ok: false, status: "rejected", reason: "spam_links" };
      }

      if (input.turnstileSecretKey?.trim()) {
        const turnstileOk = await verifyTurnstileToken({
          secretKey: input.turnstileSecretKey.trim(),
          token: input.turnstileToken ?? "",
          remoteIp: input.ip,
          fetchImpl: input.fetchImpl,
        });
        if (!turnstileOk) {
          return { ok: false, status: "rejected", reason: "turnstile_failed" };
        }
      }

      // Duplicate content suppression (same email + normalised message within window).
      const normalizedEmail = input.email.trim().toLowerCase();
      const normalizedMessage = input.message.trim().toLowerCase().replace(/\s+/g, " ");
      const contentHash = createHash("sha256")
        .update(`${normalizedEmail}|${normalizedMessage}`)
        .digest("hex");
      for (const [hash, expiresAt] of contentHashes) {
        if (expiresAt <= now) contentHashes.delete(hash);
      }
      if (contentHashes.has(contentHash)) {
        return { ok: false, status: "rate_limited", reason: "duplicate_content" };
      }

      // Global, per-IP, and per-email sliding-window rate limits.
      globalTimestamps = globalTimestamps.filter((ts) => now - ts < globalWindow && ts <= now);
      if (globalTimestamps.length >= globalMax) {
        return { ok: false, status: "rate_limited", reason: "rate_limited" };
      }
      if (!recordSlidingWindow(ipSubmissions, input.ip || "unknown", now, ipWindow, ipMax)) {
        return { ok: false, status: "rate_limited", reason: "rate_limited" };
      }
      if (!recordSlidingWindow(emailSubmissions, normalizedEmail, now, emailWindow, emailMax)) {
        return { ok: false, status: "rate_limited", reason: "rate_limited" };
      }

      globalTimestamps.push(now);
      usedNonces.set(tokenCheck.payload.nonce, now + maxAgeMs);
      pruneMapSize(usedNonces);
      contentHashes.set(contentHash, now + duplicateWindow);
      pruneMapSize(contentHashes);

      return { ok: true };
    },
  };
}

// Legacy helper kept for backwards-compatible unit tests and simple origin/burst checks.
export function createEnquiryGuard() {
  let windowStart = 0;
  let windowCount = 0;

  return (origin: string | null, website: string, now: number, production: boolean, stagingOrigin?: string) => {
    const allowed = isAllowedOriginValue(origin, { production, stagingOrigin });
    if (!allowed || website.trim()) return false;
    if (now - windowStart >= 60_000 || now < windowStart) {
      windowStart = now;
      windowCount = 0;
    }
    if (windowCount >= 20) return false;
    windowCount += 1;
    return true;
  };
}
