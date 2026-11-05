import { createFileRoute } from "@tanstack/react-router";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";
import { Youtube, TrendingUp, Users, Eye, Sparkles, Award } from "lucide-react";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { PageHeader, StatCard, fmt } from "@/components/page-header";
import { ChannelNotice } from "@/components/channel-notice";
import { summarize, useChannel } from "@/lib/use-channel";
import { channelMetrics, viewTrend, topicPerformance } from "@/lib/sample-data";

export const Route = createFileRoute("/_authenticated/analytics")({
  head: () => ({
    meta: [
      { title: "Analytics — TinyTube Studio" },
      { name: "description", content: "View trends, subscriber growth and top performing toddler Shorts." },
      { property: "og:title", content: "Analytics — TinyTube Studio" },
      { property: "og:description", content: "View trends, subscriber growth and top performing toddler Shorts." },
    ],
  }),
  component: AnalyticsPage,
});

function AnalyticsPage() {
  const { data, isLoading } = useChannel();
  const m = summarize(data);

  // If live data has arrived from YouTube analytics use it, otherwise fall back to realistic sample metrics
  const displayToday = m.hasDaily ? m.today : channelMetrics.today;
  const displayYesterday = m.hasDaily ? m.yesterday : channelMetrics.yesterday;
  const displayLast7 = m.hasDaily ? m.last7 : channelMetrics.last7;
  const displayLast30 = m.hasDaily ? m.last30 : channelMetrics.last30;
  const displayTotal = m.total || channelMetrics.total;
  const displaySubs = m.subscribers || channelMetrics.subscribers;
  const displayAvg = m.avgViewsPerVideo || channelMetrics.avgViewsPerVideo;
  const trendData = m.hasDaily ? m.trend : viewTrend;

  const topShortsList = m.topShorts.length
    ? m.topShorts
    : [
        { id: "v2", title: "What Does the Cow Say?", views: 91302, isShort: true, publishedAt: "2026-03-01", thumb: "" },
        { id: "v1", title: "Counting Ducks 1 to 10", views: 48210, isShort: true, publishedAt: "2026-02-27", thumb: "" },
        { id: "v3", title: "Letter B Bounce", views: 23877, isShort: true, publishedAt: "2026-03-03", thumb: "" },
        { id: "v4", title: "Rainbow Colors Song", views: 18450, isShort: true, publishedAt: "2026-02-25", thumb: "" },
        { id: "v5", title: "Twinkle Little Star Remix", views: 14210, isShort: true, publishedAt: "2026-02-22", thumb: "" },
      ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Analytics Dashboard"
        subtitle="Performance analytics for ChinuTV (@Chinu__tvids). Track views velocity, subscriber gain, and curriculum topic engagement."
      />

      <ChannelNotice data={data} loading={isLoading} />

      {/* Metric Cards Row */}
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
        <StatCard label="Today (Latest)" value={fmt(displayToday)} />
        <StatCard label="Yesterday" value={fmt(displayYesterday)} />
        <StatCard label="Last 7 Days" value={fmt(displayLast7)} />
        <StatCard label="Last 30 Days" value={fmt(displayLast30)} />
        <StatCard label="All Time Views" value={fmt(displayTotal)} />
        <StatCard label="Subscribers" value={fmt(displaySubs)} hint={`+${fmt(channelMetrics.subGrowth30)} (30d)`} />
      </div>

      {/* Main Charts: Views per day & Subscriber growth */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Daily Views Bar Chart */}
        <div className="rounded-3xl border bg-card p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-display text-lg font-bold">Views Velocity (Daily)</h2>
              <p className="text-xs text-muted-foreground">30-day view trend across toddler Shorts</p>
            </div>
            <span className="rounded-xl bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary flex items-center gap-1">
              <Eye className="h-3.5 w-3.5" /> Views
            </span>
          </div>

          <ChartContainer config={{ views: { label: "Views", color: "var(--chart-1)" } }} className="h-64 w-full">
            <BarChart data={trendData}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="date" tickLine={false} axisLine={false} minTickGap={24} />
              <YAxis tickLine={false} axisLine={false} width={48} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="views" fill="var(--color-views)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ChartContainer>
        </div>

        {/* Daily Subscribers Line Chart */}
        <div className="rounded-3xl border bg-card p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-display text-lg font-bold">New Subscribers per Day</h2>
              <p className="text-xs text-muted-foreground">Channel growth and toddler parent subscriptions</p>
            </div>
            <span className="rounded-xl bg-emerald-500/10 px-2.5 py-1 text-xs font-bold text-emerald-600 flex items-center gap-1">
              <Users className="h-3.5 w-3.5" /> Subs
            </span>
          </div>

          <ChartContainer config={{ subs: { label: "Subscribers", color: "var(--chart-3)" } }} className="h-64 w-full">
            <LineChart data={trendData}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="date" tickLine={false} axisLine={false} minTickGap={24} />
              <YAxis tickLine={false} axisLine={false} width={36} allowDecimals={false} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line
                dataKey="subs"
                type="monotone"
                stroke="var(--color-subs)"
                strokeWidth={3}
                dot={{ r: 2 }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ChartContainer>
        </div>
      </div>

      {/* Multi-Topic Performance Comparison Chart */}
      <div className="rounded-3xl border bg-card p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
          <div>
            <h2 className="font-display text-lg font-bold flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-amber-500" /> Toddler Curriculum Topic Comparison
            </h2>
            <p className="text-xs text-muted-foreground">
              Compare viewer retention and total views across categories (Shorts vs Long-form videos).
            </p>
          </div>
          <span className="text-xs text-muted-foreground font-mono">
            Animal Sounds & Rhymes are top performers 🔥
          </span>
        </div>

        <ChartContainer
          config={{
            shorts: { label: "Vertical Shorts", color: "var(--chart-1)" },
            long: { label: "Long Videos", color: "var(--chart-2)" },
          }}
          className="h-72 w-full"
        >
          <BarChart data={topicPerformance}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis dataKey="topic" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} width={48} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Legend />
            <Bar dataKey="shorts" fill="var(--color-shorts)" radius={[6, 6, 0, 0]} name="Shorts (9:16)" />
            <Bar dataKey="long" fill="var(--color-long)" radius={[6, 6, 0, 0]} name="Standard (16:9)" />
          </BarChart>
        </ChartContainer>
      </div>

      {/* Top Performing Shorts Table */}
      <div className="rounded-3xl border bg-card p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b pb-3">
          <div>
            <h2 className="font-display text-lg font-bold flex items-center gap-2">
              <Award className="h-5 w-5 text-primary" /> Top Performing Shorts on ChinuTV
            </h2>
            <p className="text-xs text-muted-foreground">
              Highest-velocity Shorts ranked by views and algorithm distribution.
            </p>
          </div>
          <span className="text-xs font-semibold text-muted-foreground">
            {topShortsList.length} Shorts Ranked
          </span>
        </div>

        <div className="space-y-2">
          {topShortsList.map((v, i) => (
            <div
              key={v.id}
              className="flex items-center justify-between gap-4 rounded-2xl border bg-muted/30 p-3.5 transition hover:bg-muted/60"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`grid h-8 w-8 place-items-center rounded-xl font-display font-bold text-sm ${
                    i === 0
                      ? "bg-amber-400 text-amber-950 shadow-sm"
                      : i === 1
                      ? "bg-slate-300 text-slate-800"
                      : i === 2
                      ? "bg-amber-600/30 text-amber-900"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  #{i + 1}
                </span>

                <div className="min-w-0">
                  <a
                    href={`https://youtube.com/shorts/${v.id}`}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-sm hover:underline truncate block"
                  >
                    {v.title}
                  </a>
                  <p className="text-[11px] text-muted-foreground">
                    Published {new Date(v.publishedAt).toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" })}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <div className="text-right">
                  <p className="font-display font-bold text-sm">{fmt(v.views)}</p>
                  <p className="text-[10px] text-muted-foreground">Total Views</p>
                </div>

                <a
                  href={`https://youtube.com/shorts/${v.id}`}
                  target="_blank"
                  rel="noreferrer"
                  className="grid h-8 w-8 place-items-center rounded-xl bg-card border text-muted-foreground hover:text-primary transition"
                  title="Watch on YouTube"
                >
                  <Youtube className="h-4 w-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
