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

export type ChannelVideo = { id: string; title: string; views: number; publishedAt: string; thumb?: string; isShort: boolean };
export type DayRow = { date: string; views: number; subs: number };
export type ChannelOverview = {
  connected: boolean;
  needsReconnect?: boolean;
  title?: string;
  subscribers?: number;
  views?: number;
  videoCount?: number;
  videos: ChannelVideo[];
  daily: DayRow[];
};

function isoDur(s: string) {
  const m = /PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/.exec(s);
  return m ? Number(m[1] ?? 0) * 3600 + Number(m[2] ?? 0) * 60 + Number(m[3] ?? 0) : 0;
}

export const getChannelOverview = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(async (): Promise<ChannelOverview> => {
  const { getValidAccessToken } = await import("./youtube.server");
  const token = await getValidAccessToken();
  if (!token) return { connected: false, videos: [], daily: [] };
  const h = { headers: { authorization: `Bearer ${token}` } };
  const cr = await fetch("https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics,contentDetails&mine=true", h);
  if (!cr.ok) return { connected: false, videos: [], daily: [] };
  const cj = (await cr.json()) as any;
  const c = cj.items?.[0];
  if (!c) return { connected: true, videos: [], daily: [] };

  const uploads = c.contentDetails.relatedPlaylists.uploads;
  const pl = (await fetch(`https://www.googleapis.com/youtube/v3/playlistItems?part=contentDetails&maxResults=50&playlistId=${uploads}`, h).then((r) => r.json())) as any;
  const ids: string[] = (pl.items ?? []).map((i: any) => i.contentDetails.videoId);
  let videos: ChannelVideo[] = [];
  if (ids.length) {
    const vj = (await fetch(`https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics,contentDetails&id=${ids.join(",")}`, h).then((r) => r.json())) as any;
    videos = (vj.items ?? []).map((v: any) => ({
      id: v.id,
      title: v.snippet.title,
      views: Number(v.statistics.viewCount ?? 0),
      publishedAt: v.snippet.publishedAt,
      thumb: v.snippet.thumbnails?.medium?.url ?? v.snippet.thumbnails?.default?.url,
      isShort: isoDur(v.contentDetails.duration) <= 180,
    }));
    videos.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  }

  // Daily views + subscribers need the YouTube Analytics permission.
  let daily: DayRow[] = [];
  let needsReconnect = false;
  const end = new Date();
  const start = new Date(Date.now() - 29 * 86400000);
  const f = (d: Date) => d.toISOString().slice(0, 10);
  const ar = await fetch(
    `https://youtubeanalytics.googleapis.com/v2/reports?ids=channel==MINE&startDate=${f(start)}&endDate=${f(end)}&metrics=views,subscribersGained&dimensions=day&sort=day`,
    h,
  );
  if (ar.ok) {
    const aj = (await ar.json()) as { rows?: [string, number, number][] };
    const map = new Map((aj.rows ?? []).map((r) => [r[0], r]));
    for (let i = 0; i < 30; i++) {
      const d = f(new Date(start.getTime() + i * 86400000));
      const r = map.get(d);
      daily.push({ date: d, views: r ? Number(r[1]) : 0, subs: r ? Number(r[2]) : 0 });
    }
  } else {
    needsReconnect = true;
    console.error("analytics report failed", ar.status, await ar.text());
  }

  return {
    connected: true,
    needsReconnect,
    title: c.snippet.title,
    subscribers: Number(c.statistics.subscriberCount),
    views: Number(c.statistics.viewCount),
    videoCount: Number(c.statistics.videoCount),
    videos,
    daily,
  };
});
