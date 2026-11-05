import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export type ChannelStats = {
  connected: boolean;
  title?: string;
  subscribers?: number;
  views?: number;
  videos?: number;
};

export const getChannelStats = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(async (): Promise<ChannelStats> => {
  const { getValidAccessToken } = await import("./youtube.server");
  const token = await getValidAccessToken();
  if (!token) return { connected: false };
  const r = await fetch("https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics&mine=true", {
    headers: { authorization: `Bearer ${token}` },
  });
  if (!r.ok) return { connected: false };
  const j = (await r.json()) as {
    items?: { snippet: { title: string }; statistics: { subscriberCount: string; viewCount: string; videoCount: string } }[];
  };
  const c = j.items?.[0];
  if (!c) return { connected: true };
  return {
    connected: true,
    title: c.snippet.title,
    subscribers: Number(c.statistics.subscriberCount),
    views: Number(c.statistics.viewCount),
    videos: Number(c.statistics.videoCount),
  };
});
