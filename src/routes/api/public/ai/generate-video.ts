import { createFileRoute } from "@tanstack/react-router";

const INTERACTIONS_URL = "https://generativelanguage.googleapis.com/v1beta/interactions";
const VIDEO_MODEL = "gemini-omni-1.2-flash";

type ContentPart = {
  type?: string;
  mime_type?: string;
  uri?: string;
  data?: string;
  text?: string;
};

type InteractionResponse = {
  id?: string;
  model?: string;
  status?: string;
  error?: { message?: string };
  outputs?: ContentPart[];
  steps?: Array<{
    type?: string;
    content?: ContentPart[];
  }>;
};

function extractVideoFromInteraction(data: InteractionResponse): {
  videoUrl?: string;
  textNote?: string;
} {
  const parts: ContentPart[] = [];

  if (Array.isArray(data.outputs)) {
    parts.push(...data.outputs);
  }
  if (Array.isArray(data.steps)) {
    for (const step of data.steps) {
      if (step.type === "model_output" && Array.isArray(step.content)) {
        parts.push(...step.content);
      }
    }
  }

  for (const part of parts) {
    if (part.type === "video" || part.mime_type?.startsWith("video/")) {
      if (part.uri) {
        return { videoUrl: `/api/public/ai/video?uri=${encodeURIComponent(part.uri)}` };
      }
      if (part.data) {
        const mime = part.mime_type || "video/mp4";
        return { videoUrl: `data:${mime};base64,${part.data}` };
      }
    }
  }

  const textParts = parts.filter((p) => p.type === "text" && p.text).map((p) => p.text);
  if (textParts.length > 0) {
    return { textNote: textParts.join("\n") };
  }

  return {};
}

export const Route = createFileRoute("/api/public/ai/generate-video")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body = (await request.json()) as {
            prompt: string;
            aspectRatio?: "9:16" | "16:9";
            apiKey?: string;
          };

          const apiKey = body.apiKey?.trim() || process.env["GEMINI_API_KEY"]?.trim();
          if (!apiKey) {
            return new Response(
              JSON.stringify({
                needsApiKey: true,
                error: "Gemini API key is required to generate AI videos. Add it in Settings or Vercel env vars.",
              }),
              { status: 400, headers: { "content-type": "application/json" } },
            );
          }

          const cleanPrompt = body.prompt?.trim();
          if (!cleanPrompt) {
            return new Response(JSON.stringify({ error: "Please enter a video prompt." }), {
              status: 400,
              headers: { "content-type": "application/json" },
            });
          }

          const sanitizedPrompt = cleanPrompt
            .replace(/\b(disney|pixar)[-\s]*(style)?\b/gi, "3D animated feature-film")
            .replace(/\s+/g, " ")
            .trim();

          const aspectLabel =
            body.aspectRatio === "16:9"
              ? "16:9 horizontal widescreen"
              : "9:16 vertical YouTube Shorts";

          const fullPrompt = `Generate a high-quality, toddler-friendly ${aspectLabel} animated video (8 seconds, 720p, bright cheerful colors, smooth animation, synchronized playful sound effects): ${sanitizedPrompt}`;

          const res = await fetch(INTERACTIONS_URL, {
            method: "POST",
            headers: {
              "content-type": "application/json",
              "x-goog-api-key": apiKey,
            },
            body: JSON.stringify({
              model: VIDEO_MODEL,
              input: fullPrompt,
              background: true,
              response_modalities: ["video"],
            }),
          });

          if (!res.ok) {
            const errText = await res.text();
            return new Response(
              JSON.stringify({
                error: `Gemini Video generation failed (${res.status}): ${errText}`,
              }),
              { status: res.status >= 400 && res.status < 500 ? 400 : 502, headers: { "content-type": "application/json" } },
            );
          }

          const data = (await res.json()) as InteractionResponse;
          if (!data.id) {
            return new Response(
              JSON.stringify({ error: "Gemini Interactions API did not return an interaction ID." }),
              { status: 502, headers: { "content-type": "application/json" } },
            );
          }

          // If completed synchronously, extract right away
          if (data.status === "completed") {
            const extracted = extractVideoFromInteraction(data);
            if (extracted.videoUrl) {
              return new Response(
                JSON.stringify({
                  operationName: data.id,
                  model: data.model || VIDEO_MODEL,
                  done: true,
                  videoUrl: extracted.videoUrl,
                }),
                { status: 200, headers: { "content-type": "application/json" } },
              );
            }
          }

          return new Response(
            JSON.stringify({
              operationName: data.id,
              model: data.model || VIDEO_MODEL,
            }),
            { status: 200, headers: { "content-type": "application/json" } },
          );
        } catch (err: any) {
          return new Response(
            JSON.stringify({ error: err?.message || "Failed to start video generation" }),
            { status: 500, headers: { "content-type": "application/json" } },
          );
        }
      },

      GET: async ({ request }) => {
        try {
          const url = new URL(request.url);
          const interactionId = url.searchParams.get("operationName")?.trim();
          const headerKey = request.headers.get("x-gemini-api-key")?.trim();
          const apiKey = headerKey || process.env["GEMINI_API_KEY"]?.trim();

          if (!interactionId) {
            return new Response(JSON.stringify({ error: "Missing interaction ID" }), {
              status: 400,
              headers: { "content-type": "application/json" },
            });
          }

          if (!apiKey) {
            return new Response(JSON.stringify({ error: "Missing Gemini API key" }), {
              status: 400,
              headers: { "content-type": "application/json" },
            });
          }

          const res = await fetch(`${INTERACTIONS_URL}/${encodeURIComponent(interactionId)}`, {
            headers: {
              "x-goog-api-key": apiKey,
            },
          });

          if (!res.ok) {
            const errText = await res.text();
            return new Response(
              JSON.stringify({ error: `Failed to check generation status (${res.status}): ${errText}` }),
              { status: 400, headers: { "content-type": "application/json" } },
            );
          }

          const data = (await res.json()) as InteractionResponse;

          if (data.status === "failed" || data.status === "cancelled" || data.error) {
            const detail =
              typeof data.error === "string"
                ? data.error
                : data.error?.message || JSON.stringify(data.error ?? data);
            return new Response(
              JSON.stringify({
                done: true,
                error: `Video generation ${data.status || "failed"}: ${detail}`,
              }),
              { status: 200, headers: { "content-type": "application/json" } },
            );
          }

          if (data.status !== "completed") {
            return new Response(JSON.stringify({ done: false, status: data.status }), {
              status: 200,
              headers: { "content-type": "application/json" },
            });
          }

          const extracted = extractVideoFromInteraction(data);
          if (!extracted.videoUrl) {
            return new Response(
              JSON.stringify({
                done: true,
                error: extracted.textNote
                  ? `Model returned text instead of video: ${extracted.textNote}`
                  : "Video generation completed but no video output was returned.",
              }),
              { status: 200, headers: { "content-type": "application/json" } },
            );
          }

          return new Response(
            JSON.stringify({
              done: true,
              videoUrl: extracted.videoUrl,
            }),
            { status: 200, headers: { "content-type": "application/json" } },
          );
        } catch (err: any) {
          return new Response(
            JSON.stringify({ error: err?.message || "Failed to poll video status" }),
            { status: 500, headers: { "content-type": "application/json" } },
          );
        }
      },
    },
  },
});
