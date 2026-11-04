import { createFileRoute } from "@tanstack/react-router";
import { CANONICAL_ORIGIN, redirectUri, requestHost, YT_SCOPES } from "@/lib/youtube.server";

export const Route = createFileRoute("/api/public/youtube/connect")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        // The state cookie must live on the same host as the callback.
        if (requestHost(request) !== new URL(CANONICAL_ORIGIN).host) {
          return new Response(null, {
            status: 302,
            headers: { location: `${CANONICAL_ORIGIN}/api/public/youtube/connect` },
          });
        }
        const state = crypto.randomUUID();
        const params = new URLSearchParams({
          client_id: process.env["GOOGLE_OAUTH_CLIENT_ID"]!,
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
