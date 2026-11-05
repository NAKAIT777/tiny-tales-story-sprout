import { createFileRoute } from "@tanstack/react-router";
import { getValidAccessToken } from "@/lib/youtube.server";

export const Route = createFileRoute("/api/public/youtube/upload")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body = (await request.json()) as {
            title: string;
            description?: string;
            tags?: string[];
            privacyStatus?: "public" | "unlisted" | "private";
            madeForKids?: boolean;
          };

          const token = await getValidAccessToken();
          if (!token) {
            return new Response(
              JSON.stringify({
                success: false,
                error: "YouTube account not connected. Please connect in Settings first.",
              }),
              { status: 401, headers: { "content-type": "application/json" } },
            );
          }

          const res = await fetch(
            "https://www.googleapis.com/youtube/v3/videos?part=snippet,status",
            {
              method: "POST",
              headers: {
                authorization: `Bearer ${token}`,
                "content-type": "application/json",
              },
              body: JSON.stringify({
                snippet: {
                  title: body.title,
                  description:
                    body.description ||
                    `${body.title}\n\nToddler learning fun on ChinuTV! #Shorts #ToddlerLearning`,
                  categoryId: "27", // Education
                  tags: body.tags || ["Shorts", "ToddlerFun", "ChinuTV", "KidsSong"],
                },
                status: {
                  privacyStatus: body.privacyStatus || "public",
                  selfDeclaredMadeForKids: body.madeForKids !== false,
                },
              }),
            },
          );

          if (!res.ok) {
            const errText = await res.text();
            return new Response(
              JSON.stringify({
                success: false,
                error: `YouTube API returned error (${res.status}): ${errText}`,
              }),
              { status: 400, headers: { "content-type": "application/json" } },
            );
          }

          const videoData = (await res.json()) as { id: string; snippet?: { title: string } };

          return new Response(
            JSON.stringify({
              success: true,
              videoId: videoData.id,
              url: `https://youtube.com/shorts/${videoData.id}`,
              title: videoData.snippet?.title || body.title,
            }),
            { status: 200, headers: { "content-type": "application/json" } },
          );
        } catch (err: any) {
          return new Response(
            JSON.stringify({ success: false, error: err.message }),
            { status: 500, headers: { "content-type": "application/json" } },
          );
        }
      },
    },
  },
});

