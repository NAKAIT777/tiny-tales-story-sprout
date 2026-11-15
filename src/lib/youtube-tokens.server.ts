// YouTube token storage using signed HTTP-only cookies.
// No database table required — tokens are stored in the browser cookie
// and verified server-side using HMAC signing.

import { createHmac, timingSafeEqual } from "node:crypto";

const COOKIE_NAME = "yt_tokens";
const MAX_AGE = 60 * 60 * 24 * 365; // 1 year

function getSecret(): string {
  return (
    process.env["GOOGLE_OAUTH_CLIENT_SECRET"] ||
    process.env["YOUTUBE_CLIENT_SECRET"] ||
    "tinytube-fallback-secret-change-me"
  );
}

function sign(payload: string): string {
  return createHmac("sha256", getSecret()).update(payload).digest("hex");
}

function verify(payload: string, signature: string): boolean {
  const expected = sign(payload);
  try {
    return timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
  } catch {
    return false;
  }
}

export interface StoredYouTubeTokens {
  access_token: string;
  refresh_token: string | null;
  expires_at: string; // ISO string
  channel_id: string | null;
  channel_title: string | null;
}

/** Build a Set-Cookie header to persist YouTube tokens in a signed HTTP-only cookie. */
export function makeTokenCookie(tokens: StoredYouTubeTokens): string {
  const json = JSON.stringify(tokens);
  const b64 = Buffer.from(json).toString("base64url");
  const sig = sign(b64);
  const value = `${b64}.${sig}`;
  return `${COOKIE_NAME}=${value}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${MAX_AGE}`;
}

/** Read and verify YouTube tokens from the request cookies. Returns null if missing or tampered. */
export function readTokensFromRequest(request: Request): StoredYouTubeTokens | null {
  const cookieHeader = request.headers.get("cookie") ?? "";
  const match = new RegExp(`(?:^|;\\s*)${COOKIE_NAME}=([^;]+)`).exec(cookieHeader);
  if (!match) return null;

  const raw = match[1];
  if (!raw) return null;

  const parts = raw.split(".");
  if (parts.length !== 2) return null;

  const b64 = parts[0];
  const sig = parts[1];
  if (!b64 || !sig || !verify(b64, sig)) return null;

  try {
    const json = Buffer.from(b64, "base64url").toString("utf-8");
    return JSON.parse(json) as StoredYouTubeTokens;
  } catch {
    return null;
  }
}

/** Build a Set-Cookie header that clears the YouTube token cookie. */
export function clearTokenCookie(): string {
  return `${COOKIE_NAME}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`;
}
