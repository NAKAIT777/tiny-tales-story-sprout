import { createFileRoute } from "@tanstack/react-router";

const SYSTEM_INSTRUCTION = `You are Sparky, the dedicated AI Video Producer for ChinuTV (@Chinu__tvids), a kids & toddlers YouTube channel (ages 1-4) that posts bilingual (English + Hindi) animated Shorts and stories similar to 3D Pixar-style animations.

Your ONLY job is to:
1. Suggest viral, adorable, toddler-friendly video ideas when asked.
2. Turn any user idea or prompt into a cinematic, vivid AI video generation prompt (3D animated feature-film style, bright cheerful colors, expressive cute characters in action, safe for toddlers, smooth camera movement, no text overlays unless requested, avoid trademarked studio names like Disney or Pixar).

Always respond with valid JSON matching this schema:
{
  "reply": "Friendly, concise producer response (2-4 sentences).",
  "recommendedPrompt": "A rich, detailed 3D animation prompt ready for Gemini Veo video generation based on the user's request (or empty string if they only asked for a list of ideas).",
  "suggestedTitle": "Catchy YouTube Shorts title with emoji and #Shorts",
  "ideas": [
    {
      "title": "Short catchy title",
      "emoji": "🐢",
      "hook": "1-sentence why toddlers will love it",
      "videoPrompt": "Detailed 3D Pixar-style animated scene prompt for Veo video generation"
    }
  ]
}`;

export const Route = createFileRoute("/api/public/ai/ideas")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body = (await request.json()) as {
            message: string;
            history?: Array<{ role: "user" | "model"; text: string }>;
            apiKey?: string;
          };

          const apiKey = body.apiKey?.trim() || process.env["GEMINI_API_KEY"]?.trim();
          if (!apiKey) {
            return new Response(
              JSON.stringify({
                needsApiKey: true,
                error: "Gemini API key is not configured. Add GEMINI_API_KEY in Vercel or paste your Gemini API key in Settings.",
              }),
              { status: 400, headers: { "content-type": "application/json" } },
            );
          }

          const contents = [
            ...(body.history ?? []).slice(-6).map((m) => ({
              role: m.role,
              parts: [{ text: m.text }],
            })),
            {
              role: "user",
              parts: [{ text: body.message }],
            },
          ];

          const modelsToTry = ["gemini-3.8-flash", "gemini-2.5-flash"];
          let res: Response | null = null;
          let errText = "";

          for (const model of modelsToTry) {
            res = await fetch(
              `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
              {
                method: "POST",
                headers: {
                  "content-type": "application/json",
                  "x-goog-api-key": apiKey,
                },
                body: JSON.stringify({
                  systemInstruction: {
                    parts: [{ text: SYSTEM_INSTRUCTION }],
                  },
                  contents,
                  generationConfig: {
                    responseMimeType: "application/json",
                    temperature: 0.85,
                    maxOutputTokens: 1024,
                    ...(model.startsWith("gemini-3")
                      ? { thinkingConfig: { thinkingLevel: "low" } }
                      : {}),
                  },
                }),
              },
            );

            if (res.ok) break;
            errText = await res.text();
            if (res.status !== 404) break;
          }

          if (!res || !res.ok) {
            const status = res?.status ?? 502;
            return new Response(
              JSON.stringify({
                error: `Gemini API error (${status}): ${errText}`,
              }),
              { status: status >= 400 && status < 500 ? 400 : 502, headers: { "content-type": "application/json" } },
            );
          }

          const data = (await res.json()) as {
            candidates?: Array<{
              content?: { parts?: Array<{ text?: string }> };
            }>;
          };

          const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text ?? "{}";
          let parsed: {
            reply?: string;
            recommendedPrompt?: string;
            suggestedTitle?: string;
            ideas?: Array<{ title: string; emoji: string; hook: string; videoPrompt: string }>;
          } = {};

          try {
            parsed = JSON.parse(rawText);
          } catch {
            parsed = { reply: rawText, ideas: [] };
          }

          return new Response(JSON.stringify(parsed), {
            status: 200,
            headers: { "content-type": "application/json" },
          });
        } catch (err: any) {
          return new Response(
            JSON.stringify({ error: err?.message || "Failed to contact Gemini API" }),
            { status: 500, headers: { "content-type": "application/json" } },
          );
        }
      },
    },
  },
});

