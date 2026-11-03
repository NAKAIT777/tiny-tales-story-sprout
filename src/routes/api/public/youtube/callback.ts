import { createFileRoute } from "@tanstack/react-router";
import { redirectUri } from "@/lib/youtube.server";

const page = (msg: string) =>
  new Response(
    `<html><body style="font-family:sans-serif;padding:40px;text-align:center"><h2>${msg}</h2><p>You can close this tab and go back to the studio.</p></body></html>`,
    { headers: { "content-type": "text/html; charset=utf-8" } },
  );

export const Route = createFileRoute("/api/public/youtube/callback")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const code = url.searchParams.get("code");
        const state = url.searchParams.get("state");
        const cookie = request.headers.get("cookie") ?? "";
        const saved = /(?:^|;\s*)yt_state=([^;]+)/.exec(cookie)?.[1];
        if (!code || !state || state !== saved) return page("Connection failed — please try again.");

        const res = await fetch("https://oauth2.googleapis.com/token", {
          method: "POST",
          headers: { "content-type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            code,
            client_id: process.env["GOOGLE_OAUTH_CLIENT_ID"]!,
            client_secret: process.env["GOOGLE_OAUTH_CLIENT_SECRET"]!,
            redirect_uri: redirectUri(request),
            grant_type: "authorization_code",
          }),
        });
        if (!res.ok) {
          console.error("token exchange failed", await res.text());
          return page("Google rejected the connection.");
        }
        const t = (await res.json()) as { access_token: string; refresh_token?: string; expires_in: number };
        const ch = await fetch("https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true", {
          headers: { authorization: `Bearer ${t.access_token}` },
        }).then((r) => r.json() as Promise<{ items?: { id: string; snippet: { title: string } }[] }>);
        const item = ch.items?.[0];

        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        await supabaseAdmin.from("youtube_connection").upsert({
          id: 1,
          access_token: t.access_token,
          refresh_token: t.refresh_token ?? null,
          expires_at: new Date(Date.now() + t.expires_in * 1000).toISOString(),
          channel_id: item?.id ?? null,
          channel_title: item?.snippet.title ?? null,
          updated_at: new Date().toISOString(),
        });
        return page(`Connected to ${item?.snippet.title ?? "YouTube"} ✅`);
      },
    },
  },
});
