import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/public/ai/video")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        try {
          const url = new URL(request.url);
          const videoUri = url.searchParams.get("uri")?.trim();
          const queryKey = url.searchParams.get("key")?.trim();
          const headerKey = request.headers.get("x-gemini-api-key")?.trim();
          const apiKey = headerKey || queryKey || process.env["GEMINI_API_KEY"]?.trim();

          if (!videoUri || !videoUri.startsWith("https://generativelanguage.googleapis.com/")) {
            return new Response("Invalid video URI", { status: 400 });
          }

          if (!apiKey) {
            return new Response("Missing Gemini API key", { status: 401 });
          }

          const res = await fetch(videoUri, {
            headers: {
              "x-goog-api-key": apiKey,
            },
          });

          if (!res.ok) {
            return new Response(`Upstream video fetch failed (${res.status})`, { status: res.status });
          }

          return new Response(res.body, {
            status: 200,
            headers: {
              "content-type": res.headers.get("content-type") || "video/mp4",
              "cache-control": "private, max-age=3600",
            },
          });
        } catch (err: any) {
          return new Response(err?.message || "Failed to stream video", { status: 500 });
        }
      },
    },
  },
});

