import { createFileRoute } from "@tanstack/react-router";
import { CANONICAL_ORIGIN, redirectUri, requestHost, YT_SCOPES } from "@/lib/youtube.server";

export const Route = createFileRoute("/api/public/youtube/connect")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const clientId = process.env["GOOGLE_OAUTH_CLIENT_ID"] || process.env["YOUTUBE_CLIENT_ID"];

        if (!clientId) {
          return new Response(
            `<html><body style="font-family:sans-serif;padding:40px;text-align:center;line-height:1.6">
              <h2 style="color:#d97706">Google OAuth Credentials Required</h2>
              <p>Please configure <code>GOOGLE_OAUTH_CLIENT_ID</code> and <code>GOOGLE_OAUTH_CLIENT_SECRET</code> in your Vercel or environment variables.</p>
              <p>Authorized redirect URI: <code>${redirectUri(request)}</code></p>
              <p><a href="/settings" style="color:#2563eb;text-decoration:underline">Go back to Settings</a></p>
            </body></html>`,
            { headers: { "content-type": "text/html; charset=utf-8" }, status: 400 },
          );
        }

        const canonicalHost = new URL(CANONICAL_ORIGIN).host;
        const currentHost = requestHost(request);

        // If request is on a different preview subdomain and CANONICAL_ORIGIN is fixed, forward
        if (canonicalHost && currentHost !== canonicalHost && !currentHost.includes("localhost")) {
          return new Response(null, {
            status: 302,
            headers: { location: `${CANONICAL_ORIGIN}/api/public/youtube/connect` },
          });
        }

        const state = crypto.randomUUID();
        const params = new URLSearchParams({
          client_id: clientId,
          redirect_uri: redirectUri(request),
          response_type: "code",
          scope: YT_SCOPES,
          access_type: "offline",
          prompt: "consent",
          state,
        });

        return new Response(null, {
          status: 302,
          headers: {
            location: `https://accounts.google.com/o/oauth2/v2/auth?${params}`,
            "set-cookie": `yt_state=${state}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=600`,
          },
        });
      },
    },
  },
});
