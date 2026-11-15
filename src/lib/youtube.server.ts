// YouTube OAuth and API Server Utilities
// Primary token storage: signed HTTP-only cookies (no DB required)
// Optional fallback: Supabase youtube_connection table (if available)

export const CANONICAL_ORIGIN =
  process.env["APP_URL"] ||
  (process.env["VERCEL_URL"] ? `https://${process.env["VERCEL_URL"]}` : null) ||
  "https://tiny-tales-story-sprout.vercel.app";

export function requestHost(request: Request) {
  return request.headers.get("x-forwarded-host") ?? new URL(request.url).host;
}

export function redirectUri(request?: Request) {
  if (process.env["YOUTUBE_REDIRECT_URI"]) {
    return process.env["YOUTUBE_REDIRECT_URI"];
  }
  if (request) {
    const host = requestHost(request);
    const proto = request.headers.get("x-forwarded-proto") || (host.includes("localhost") ? "http" : "https");
    return `${proto}://${host}/api/public/youtube/callback`;
  }
  return `${CANONICAL_ORIGIN}/api/public/youtube/callback`;
}

export const YT_SCOPES = [
  "https://www.googleapis.com/auth/youtube.readonly",
  "https://www.googleapis.com/auth/youtube.upload",
  "https://www.googleapis.com/auth/yt-analytics.readonly",
].join(" ");

// ---------- Token retrieval ----------

/** Get a valid YouTube access token. Reads from cookie first, then Supabase fallback, then env var. */
export async function getValidAccessToken(request?: Request): Promise<string | null> {
  // 1. Try reading from signed cookie (primary method)
  if (request) {
    const { readTokensFromRequest } = await import("./youtube-tokens.server");
    const tokens = readTokensFromRequest(request);
    if (tokens) {
      // Check if token is still valid (with 60s buffer)
      if (new Date(tokens.expires_at).getTime() > Date.now() + 60_000) {
        return tokens.access_token;
      }
      // Token expired — try to refresh
      if (tokens.refresh_token) {
        const refreshed = await refreshAccessToken(tokens.refresh_token);
        if (refreshed) return refreshed.access_token;
      }
    }
  }

  // 2. Try Supabase fallback (if youtube_connection table exists)
  try {
    if (process.env["SUPABASE_URL"] && process.env["SUPABASE_SERVICE_ROLE_KEY"]) {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { data: row } = await (supabaseAdmin as any).from("youtube_connection").select("*").eq("id", 1).maybeSingle();
      if (row) {
        if (new Date(row.expires_at).getTime() > Date.now() + 60_000) return row.access_token;
        if (row.refresh_token) {
          const refreshed = await refreshAccessToken(row.refresh_token);
          if (refreshed) {
            // Update DB with refreshed token
            await (supabaseAdmin as any)
              .from("youtube_connection")
              .update({
                access_token: refreshed.access_token,
                expires_at: refreshed.expires_at,
                updated_at: new Date().toISOString(),
              })
              .eq("id", 1);
            return refreshed.access_token;
          }
        }
      }
    }
  } catch {
    // Supabase table might not exist — that's fine, cookies are the primary method
  }

  // 3. Env override for local testing
  return process.env["YOUTUBE_ACCESS_TOKEN"] || null;
}

async function refreshAccessToken(refreshToken: string): Promise<{ access_token: string; expires_at: string } | null> {
  const clientId = process.env["GOOGLE_OAUTH_CLIENT_ID"] || process.env["YOUTUBE_CLIENT_ID"];
  const clientSecret = process.env["GOOGLE_OAUTH_CLIENT_SECRET"] || process.env["YOUTUBE_CLIENT_SECRET"];
  if (!clientId || !clientSecret) return null;

  try {
    const res = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        refresh_token: refreshToken,
        grant_type: "refresh_token",
      }),
    });
    if (!res.ok) return null;
    const t = (await res.json()) as { access_token: string; expires_in: number };
    return {
      access_token: t.access_token,
      expires_at: new Date(Date.now() + t.expires_in * 1000).toISOString(),
    };
  } catch {
    return null;
  }
}
