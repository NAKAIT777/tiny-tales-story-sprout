import { createFileRoute } from "@tanstack/react-router";
import { redirectUri } from "@/lib/youtube.server";

const page = (msg: string, success = true) =>
  new Response(
    `<html>
      <head><title>YouTube Channel Connection</title></head>
      <body style="font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding:48px 24px; text-align:center; background:#f8fafc; color:#0f172a;">
        <div style="max-width:440px; margin:0 auto; background:#ffffff; border-radius:24px; padding:36px; box-shadow:0 10px 25px -5px rgba(0,0,0,0.06); border:1px solid #e2e8f0;">
          <div style="font-size:48px; margin-bottom:16px;">${success ? "🎉" : "⚠️"}</div>
          <h2 style="font-size:22px; margin:0 0 12px; font-weight:700;">${msg}</h2>
          <p style="color:#64748b; font-size:15px; margin:0 0 24px;">${success ? "Your YouTube channel is securely linked for automatic video uploads and analytics." : "Please check your Google OAuth credentials in Settings and try again."}</p>
          <a href="/settings" style="display:inline-block; background:#f97316; color:#ffffff; font-weight:600; text-decoration:none; padding:12px 24px; border-radius:12px; font-size:14px;">Return to Studio</a>
        </div>
      </body>
    </html>`,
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

        if (!code || !state || (saved && state !== saved)) {
          return page("Connection state mismatch — please try again.", false);
        }

        const clientId = process.env["GOOGLE_OAUTH_CLIENT_ID"] || process.env["YOUTUBE_CLIENT_ID"];
        const clientSecret = process.env["GOOGLE_OAUTH_CLIENT_SECRET"] || process.env["YOUTUBE_CLIENT_SECRET"];

        if (!clientId || !clientSecret) {
          return page("OAuth client credentials not configured on server.", false);
        }

        const res = await fetch("https://oauth2.googleapis.com/token", {
          method: "POST",
          headers: { "content-type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            code,
            client_id: clientId,
            client_secret: clientSecret,
            redirect_uri: redirectUri(request),
            grant_type: "authorization_code",
          }),
        });

        if (!res.ok) {
          console.error("Token exchange failed", await res.text());
          return page("Google rejected the connection authorization.", false);
        }

        const t = (await res.json()) as { access_token: string; refresh_token?: string; expires_in: number };

        const ch = await fetch("https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true", {
          headers: { authorization: `Bearer ${t.access_token}` },
        }).then((r) => r.json() as Promise<{ items?: { id: string; snippet: { title: string } }[] }>);

        const item = ch.items?.[0];

        // Save tokens to Supabase
        let dbError: string | null = null;
        if (!process.env["SUPABASE_URL"] || !process.env["SUPABASE_SERVICE_ROLE_KEY"]) {
          dbError = `Missing env vars: ${[
            !process.env["SUPABASE_URL"] ? "SUPABASE_URL" : "",
            !process.env["SUPABASE_SERVICE_ROLE_KEY"] ? "SUPABASE_SERVICE_ROLE_KEY" : "",
          ].filter(Boolean).join(", ")}. Add them in Vercel → Project → Settings → Environment Variables, then redeploy.`;
        } else {
          try {
            const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
            const { error } = await supabaseAdmin.from("youtube_connection").upsert({
              id: 1,
              access_token: t.access_token,
              refresh_token: t.refresh_token ?? null,
              expires_at: new Date(Date.now() + t.expires_in * 1000).toISOString(),
              channel_id: item?.id ?? null,
              channel_title: item?.snippet.title ?? null,
              updated_at: new Date().toISOString(),
            });
            if (error) {
              dbError = `Supabase upsert error: ${error.message}. The youtube_connection table may not exist — run the SQL migration in Supabase SQL Editor.`;
            }
          } catch (dbErr: any) {
            dbError = String(dbErr?.message ?? dbErr);
          }
        }

        if (dbError) {
          console.error("YouTube callback DB save failed:", dbError);
          return new Response(
            `<html>
              <head><title>YouTube Connection</title></head>
              <body style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;padding:48px 24px;text-align:center;background:#f8fafc;color:#0f172a;">
                <div style="max-width:520px;margin:0 auto;background:#fff;border-radius:24px;padding:36px;box-shadow:0 10px 25px -5px rgba(0,0,0,0.06);border:1px solid #e2e8f0;">
                  <div style="font-size:48px;margin-bottom:16px;">⚠️</div>
                  <h2 style="font-size:20px;margin:0 0 12px;font-weight:700;">Google Sign-In Succeeded, But Token Save Failed</h2>
                  <p style="color:#64748b;font-size:14px;margin:0 0 16px;">Your channel <strong>${item?.snippet.title ?? "ChinuTV"}</strong> was authenticated, but we couldn't save the connection to the database.</p>
                  <div style="background:#fef2f2;border:1px solid #fecaca;border-radius:12px;padding:16px;text-align:left;margin-bottom:20px;">
                    <p style="font-size:12px;font-family:monospace;color:#dc2626;margin:0;word-break:break-all;">${dbError}</p>
                  </div>
                  <p style="font-size:13px;color:#64748b;margin:0 0 20px;">Fix the issue above, then click <strong>Connect YouTube</strong> in Settings again.</p>
                  <a href="/settings" style="display:inline-block;background:#f97316;color:#fff;font-weight:600;text-decoration:none;padding:12px 24px;border-radius:12px;font-size:14px;">Return to Settings</a>
                </div>
              </body>
            </html>`,
            { headers: { "content-type": "text/html; charset=utf-8" }, status: 200 },
          );
        }

        return page(`Connected to ${item?.snippet.title ?? "ChinuTV"} ✅`, true);
      },
    },
  },
});
