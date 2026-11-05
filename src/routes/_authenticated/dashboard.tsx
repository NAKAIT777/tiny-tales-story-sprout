import { createFileRoute, Link } from "@tanstack/react-router";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  Sparkles,
  CalendarPlus,
  Layers,
  ArrowRight,
  TrendingUp,
  Clock,
  CheckCircle2,
  Play,
  Youtube,
  BarChart2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { StatCard, fmt } from "@/components/page-header";
import { ChannelNotice } from "@/components/channel-notice";
import { summarize, useChannel } from "@/lib/use-channel";
import { useVideoStore } from "@/lib/video-store";
import { channelMetrics, viewTrend } from "@/lib/sample-data";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — TinyTube Studio" },
      { name: "description", content: "Overview of your toddler channel views, subscribers and recent Shorts." },
      { property: "og:title", content: "Dashboard — TinyTube Studio" },
      { property: "og:description", content: "Overview of your toddler channel views, subscribers and recent Shorts." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const { data, isLoading } = useChannel();
  const { videos } = useVideoStore();
  const m = summarize(data);

  // Content pipeline statistics
  const draftsCount = videos.filter((v) => v.status === "draft").length;
  const processingCount = videos.filter((v) => v.status === "processing").length;
  const scheduledCount = videos.filter((v) => v.status === "scheduled").length;
  const publishedCount = videos.filter((v) => v.status === "published").length;

  const nextScheduled = videos
    .filter((v) => v.status === "scheduled" && v.scheduledAt)
    .sort((a, b) => new Date(a.scheduledAt!).getTime() - new Date(b.scheduledAt!).getTime())[0];

  // Display metrics using live YouTube data or realistic cached metrics
  const displayTotal = m.total || channelMetrics.total;
  const displayLast7 = m.hasDaily ? m.last7 : channelMetrics.last7;
  const displaySubs = m.subscribers || channelMetrics.subscribers;
  const displayAvg = m.avgViewsPerVideo || channelMetrics.avgViewsPerVideo;
  const trendData = m.hasDaily ? m.trend : viewTrend;

  return (
    <div className="space-y-8">
      {/* Hero Welcome Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-hero p-8 text-primary-foreground shadow-pop">
        <div className="relative z-10 max-w-2xl">
          <Badge variant="secondary" className="mb-3 bg-white/20 text-white backdrop-blur-md">
            ChinuTV Creator Studio · @Chinu__tvids
          </Badge>
          <h1 className="font-display text-4xl font-bold tracking-tight">
            Hello{data?.title ? `, ${data.title}` : ""}! ☀️
          </h1>
          <p className="mt-2 text-base opacity-95">
            Your automated toddler YouTube channel platform. Plan scripts, generate 9:16 vertical Shorts,
            and schedule auto-publishing with Vercel Cron.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild variant="secondary" className="gap-2 shadow-sm font-semibold">
              <Link to="/studio">
                <Sparkles className="h-4 w-4" /> New Toddler Short
              </Link>
            </Button>
            <Button asChild variant="secondary" className="gap-2 shadow-sm font-semibold">
              <Link to="/studio">
                <Layers className="h-4 w-4" /> Bulk Generator
              </Link>
            </Button>
            <Button asChild variant="secondary" className="gap-2 shadow-sm font-semibold">
              <Link to="/calendar">
                <CalendarPlus className="h-4 w-4" /> Publishing Calendar
              </Link>
            </Button>
          </div>
        </div>
        <span className="absolute -right-6 -bottom-8 text-9xl opacity-20 select-none pointer-events-none">
          🧸
        </span>
      </section>

      {/* Channel Connection Notice */}
      <ChannelNotice data={data} loading={isLoading} />

      {/* Metric Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total views" value={fmt(displayTotal)} />
        <StatCard label="Last 7 days" value={fmt(displayLast7)} />
        <StatCard
          label="Subscribers"
          value={fmt(displaySubs)}
          hint={m.hasDaily ? `+${fmt(m.subGrowth30)} in 30 days` : `+${fmt(channelMetrics.subGrowth30)} in 30 days`}
        />
        <StatCard label="Avg views / Short" value={fmt(displayAvg)} />
      </div>

      {/* Content Pipeline Status Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Link
          to="/library"
          className="flex items-center justify-between rounded-2xl border bg-card p-4 transition hover:border-primary shadow-xs"
        >
          <div>
            <p className="text-xs font-semibold text-muted-foreground">Drafts</p>
            <p className="font-display text-2xl font-bold">{draftsCount}</p>
          </div>
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-muted text-lg">📝</span>
        </Link>

        <Link
          to="/library"
          className="flex items-center justify-between rounded-2xl border bg-card p-4 transition hover:border-primary shadow-xs"
        >
          <div>
            <p className="text-xs font-semibold text-muted-foreground">Processing (Rendering)</p>
            <p className="font-display text-2xl font-bold text-amber-600">{processingCount}</p>
          </div>
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-amber-100 text-lg">🎬</span>
        </Link>

        <Link
          to="/calendar"
          className="flex items-center justify-between rounded-2xl border bg-card p-4 transition hover:border-primary shadow-xs"
        >
          <div>
            <p className="text-xs font-semibold text-muted-foreground">Scheduled Queue</p>
            <p className="font-display text-2xl font-bold text-sky-600">{scheduledCount}</p>
          </div>
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-sky-100 text-lg">📅</span>
        </Link>

        <Link
          to="/library"
          className="flex items-center justify-between rounded-2xl border bg-card p-4 transition hover:border-primary shadow-xs"
        >
          <div>
            <p className="text-xs font-semibold text-muted-foreground">Published (Live)</p>
            <p className="font-display text-2xl font-bold text-emerald-600">{publishedCount}</p>
          </div>
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-100 text-lg">🚀</span>
        </Link>
      </div>

      {/* Views Trend Chart & Next Scheduled Short */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-3xl border bg-card p-6 shadow-sm lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-display text-xl font-bold">Views, Last 30 Days</h2>
              <p className="text-xs text-muted-foreground">
                Daily toddler view counts (Shorts algorithm velocity)
              </p>
            </div>
            <Button asChild variant="outline" size="sm" className="gap-1 text-xs">
              <Link to="/analytics">
                <BarChart2 className="h-3.5 w-3.5" /> Full Analytics
              </Link>
            </Button>
          </div>

          <ChartContainer config={{ views: { label: "Views", color: "var(--chart-1)" } }} className="h-64 w-full">
            <AreaChart data={trendData}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="date" tickLine={false} axisLine={false} minTickGap={24} />
              <YAxis tickLine={false} axisLine={false} width={48} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area
                dataKey="views"
                type="monotone"
                stroke="var(--color-views)"
                fill="var(--color-views)"
                fillOpacity={0.25}
                strokeWidth={3}
              />
            </AreaChart>
          </ChartContainer>
        </div>

        {/* Next Up / Scheduled Short Spotlight */}
        <div className="flex flex-col justify-between rounded-3xl border bg-card p-6 shadow-sm">
          <div>
            <div className="flex items-center justify-between border-b pb-3 mb-4">
              <h3 className="font-display text-base font-bold flex items-center gap-2">
                <Clock className="h-4 w-4 text-sky-500" /> Next Scheduled Drop
              </h3>
              <Badge variant="outline" className="text-xs">
                Auto-Publish
              </Badge>
            </div>

            {nextScheduled ? (
              <div className="space-y-4">
                <div className="relative aspect-[9/16] w-full max-w-[140px] mx-auto overflow-hidden rounded-2xl bg-gradient-to-b from-sky-100 to-indigo-100 p-3 shadow-inner flex flex-col justify-between text-center">
                  <span className="text-4xl my-auto animate-bounce">{nextScheduled.emoji}</span>
                  <span className="rounded bg-black/60 text-white text-[10px] p-1 font-mono">
                    9:16 Shorts
                  </span>
                </div>
                <div>
                  <h4 className="font-display font-bold text-base text-center line-clamp-1">
                    {nextScheduled.title}
                  </h4>
                  <p className="mt-1 text-xs text-center text-muted-foreground">
                    Scheduled for{" "}
                    <strong>
                      {new Date(nextScheduled.scheduledAt!).toLocaleDateString([], {
                        month: "short",
                        day: "numeric",
                      })}{" "}
                      at{" "}
                      {new Date(nextScheduled.scheduledAt!).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </strong>
                  </p>
                </div>
              </div>
            ) : (
              <div className="py-8 text-center text-xs text-muted-foreground space-y-2">
                <span className="text-4xl block">📅</span>
                <p>No video scheduled for auto-publishing.</p>
                <Button asChild size="sm" variant="outline" className="mt-2 text-xs">
                  <Link to="/calendar">Open Calendar</Link>
                </Button>
              </div>
            )}
          </div>

          <div className="mt-6 border-t pt-4">
            <Button asChild variant="ghost" size="sm" className="w-full justify-between text-xs">
              <Link to="/calendar">
                <span>View Publishing Calendar</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
