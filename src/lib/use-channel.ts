import { useQuery } from "@tanstack/react-query";
import { getChannelOverview, type ChannelOverview } from "./youtube.functions";

export function useChannel() {
  return useQuery({ queryKey: ["yt-overview"], queryFn: () => getChannelOverview(), staleTime: 5 * 60_000 });
}

export function summarize(o: ChannelOverview | undefined) {
  const daily = o?.daily ?? [];
  const sum = (n: number) => daily.slice(-n).reduce((a, d) => a + d.views, 0);
  // Analytics data lags ~2 days; "today" = latest day reported.
  const today = daily.at(-1)?.views ?? 0;
  const yesterday = daily.at(-2)?.views ?? 0;
  const videos = o?.videos ?? [];
  const total = o?.views ?? 0;
  return {
    today,
    yesterday,
    last7: sum(7),
    last30: sum(30),
    total,
    subscribers: o?.subscribers ?? 0,
    subGrowth30: daily.reduce((a, d) => a + d.subs, 0),
    avgViewsPerVideo: o?.videoCount ? Math.round(total / o.videoCount) : 0,
    trend: daily.map((d) => ({ ...d, date: new Date(d.date).toLocaleDateString("en", { month: "short", day: "numeric" }) })),
    topShorts: videos.filter((v) => v.isShort).sort((a, b) => b.views - a.views).slice(0, 10),
    recent: videos.slice(0, 5),
    hasDaily: daily.length > 0,
  };
}
