// One fixed address registered in Google Cloud, so every preview host works.
export const CANONICAL_ORIGIN = "https://id-preview--b8153a43-f590-4003-9fb1-2a49d303bc9e.lovable.app";

export function redirectUri(_request?: Request) {
  return `${CANONICAL_ORIGIN}/api/public/youtube/callback`;
}

export function requestHost(request: Request) {
  return request.headers.get("x-forwarded-host") ?? new URL(request.url).host;
}

export const YT_SCOPES = [
  "https://www.googleapis.com/auth/youtube.readonly",
  "https://www.googleapis.com/auth/youtube.upload",
  "https://www.googleapis.com/auth/yt-analytics.readonly",
].join(" ");

export async function getValidAccessToken() {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data: row } = await supabaseAdmin.from("youtube_connection").select("*").eq("id", 1).maybeSingle();
  if (!row) return null;
  if (new Date(row.expires_at).getTime() > Date.now() + 60_000) return row.access_token;
  if (!row.refresh_token) return null;
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: process.env["GOOGLE_OAUTH_CLIENT_ID"]!,
      client_secret: process.env["GOOGLE_OAUTH_CLIENT_SECRET"]!,
      refresh_token: row.refresh_token,
      grant_type: "refresh_token",
    }),
  });
  if (!res.ok) return null;
  const t = (await res.json()) as { access_token: string; expires_in: number };
  await supabaseAdmin.from("youtube_connection").update({
    access_token: t.access_token,
    expires_at: new Date(Date.now() + t.expires_in * 1000).toISOString(),
    updated_at: new Date().toISOString(),
  }).eq("id", 1);
  return t.access_token;
}
