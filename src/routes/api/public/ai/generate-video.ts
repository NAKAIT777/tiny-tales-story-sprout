import { createFileRoute } from "@tanstack/react-router";

const VEO_MODELS = ["veo-3.0-fast-generate-001", "veo-2.0-generate-001"];

export const Route = createFileRoute("/api/public/ai/generate-video")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body = (await request.json()) as {
            prompt: string;
            aspectRatio?: "9:16" | "16:9";
            durationSeconds?: number;
            model?: string;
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

          const aspectRatio = body.aspectRatio === "16:9" ? "16:9" : "9:16";
          const modelsToTry = body.model ? [body.model, ...VEO_MODELS.filter((m) => m !== body.model)] : VEO_MODELS;

          let lastError = "";
          for (const model of modelsToTry) {
            const parameters: Record<string, unknown> = {
              sampleCount: 1,
              aspectRatio,
              personGeneration: "allow_all",
            };

            if (model.startsWith("veo-3")) {
              parameters["resolution"] = "720p";
              parameters["durationSeconds"] = body.durationSeconds || 8;
            } else {
              parameters["durationSeconds"] = Math.min(8, Math.max(5, body.durationSeconds || 6));
            }

            const payload = {
              instances: [{ prompt: cleanPrompt }],
              parameters,
            };

            const res = await fetch(
              `https://generativelanguage.googleapis.com/v1beta/models/${model}:predictLongRunning`,
              {
                method: "POST",
                headers: {
                  "content-type": "application/json",
                  "x-goog-api-key": apiKey,
                },
                body: JSON.stringify(payload),
              },
            );

            if (res.ok) {
              const data = (await res.json()) as { name?: string };
              if (!data.name) {
                return new Response(
                  JSON.stringify({ error: "Gemini Veo did not return an operation name." }),
                  { status: 502, headers: { "content-type": "application/json" } },
                );
              }
              return new Response(
                JSON.stringify({
                  operationName: data.name,
                  model,
                }),
                { status: 200, headers: { "content-type": "application/json" } },
              );
            }

            lastError = await res.text();
            // Retry with fallback model only if model not found / unsupported
            if (res.status !== 404 && res.status !== 400) {
              break;
            }
          }

          return new Response(
            JSON.stringify({
              error: `Gemini Veo video generation failed: ${lastError}`,
            }),
            { status: 400, headers: { "content-type": "application/json" } },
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
          const operationName = url.searchParams.get("operationName")?.trim();
          const headerKey = request.headers.get("x-gemini-api-key")?.trim();
          const apiKey = headerKey || process.env["GEMINI_API_KEY"]?.trim();

          if (!operationName) {
            return new Response(JSON.stringify({ error: "Missing operationName" }), {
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

          const res = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/${operationName}`,
            {
              headers: {
                "x-goog-api-key": apiKey,
              },
            },
          );

          if (!res.ok) {
            const errText = await res.text();
            return new Response(
              JSON.stringify({ error: `Failed to check generation status (${res.status}): ${errText}` }),
              { status: 400, headers: { "content-type": "application/json" } },
            );
          }

          const data = (await res.json()) as {
            done?: boolean;
            error?: { message?: string };
            response?: {
              generateVideoResponse?: {
                generatedSamples?: Array<{ video?: { uri?: string } }>;
              };
              generatedVideos?: Array<{ video?: { uri?: string } }>;
            };
          };

          if (data.error) {
            return new Response(
              JSON.stringify({ done: true, error: data.error.message || "Video generation failed" }),
              { status: 200, headers: { "content-type": "application/json" } },
            );
          }

          if (!data.done) {
            return new Response(JSON.stringify({ done: false }), {
              status: 200,
              headers: { "content-type": "application/json" },
            });
          }

          const videoUri =
            data.response?.generateVideoResponse?.generatedSamples?.[0]?.video?.uri ||
            data.response?.generatedVideos?.[0]?.video?.uri;

          if (!videoUri) {
            return new Response(
              JSON.stringify({
                done: true,
                error: "Video finished but no downloadable video URI was returned (safety filter may have triggered).",
              }),
              { status: 200, headers: { "content-type": "application/json" } },
            );
          }

          return new Response(
            JSON.stringify({
              done: true,
              videoUrl: `/api/public/ai/video?uri=${encodeURIComponent(videoUri)}`,
              rawUri: videoUri,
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

