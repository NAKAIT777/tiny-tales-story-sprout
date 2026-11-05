// YouTube OAuth and API Server Utilities optimized for Vercel and Lovable deployments

export const CANONICAL_ORIGIN =
  process.env["APP_URL"] ||
  (process.env["VERCEL_URL"] ? `https://${process.env["VERCEL_URL"]}` : null) ||
  "https://id-preview--b8153a43-f590-4003-9fb1-2a49d303bc9e.lovable.app";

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

export async function getValidAccessToken(): Promise<string | null> {
  try {
    if (!process.env["SUPABASE_URL"] || !process.env["SUPABASE_SERVICE_ROLE_KEY"]) {
      // Return env override token if available for local/testing
      return process.env["YOUTUBE_ACCESS_TOKEN"] || null;
    }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row } = await supabaseAdmin.from("youtube_connection").select("*").eq("id", 1).maybeSingle();
    if (!row) return null;
    if (new Date(row.expires_at).getTime() > Date.now() + 60_000) return row.access_token;
    if (!row.refresh_token) return null;

    const clientId = process.env["GOOGLE_OAUTH_CLIENT_ID"] || process.env["YOUTUBE_CLIENT_ID"];
    const clientSecret = process.env["GOOGLE_OAUTH_CLIENT_SECRET"] || process.env["YOUTUBE_CLIENT_SECRET"];

    if (!clientId || !clientSecret) return null;

    const res = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        refresh_token: row.refresh_token,
        grant_type: "refresh_token",
      }),
    });
    if (!res.ok) return null;
    const t = (await res.json()) as { access_token: string; expires_in: number };
    await supabaseAdmin
      .from("youtube_connection")
      .update({
        access_token: t.access_token,
        expires_at: new Date(Date.now() + t.expires_in * 1000).toISOString(),
        updated_at: new Date().toISOString(),
      })
      .eq("id", 1);
    return t.access_token;
  } catch (err) {
    console.error("getValidAccessToken error:", err);
    return null;
  }
}
