import { createFileRoute } from "@tanstack/react-router";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { PageHeader, StatCard, fmt } from "@/components/page-header";
import { channelMetrics as m, sampleVideos, topicPerformance, viewTrend } from "@/lib/sample-data";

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
  const top = sampleVideos.filter((v) => v.views).sort((a, b) => (b.views ?? 0) - (a.views ?? 0));
  return (
    <div className="space-y-6">
      <PageHeader title="Analytics" subtitle="How your channel is growing." />
      <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
        <StatCard label="Today" value={fmt(m.today)} />
        <StatCard label="Yesterday" value={fmt(m.yesterday)} />
        <StatCard label="Last 7 days" value={fmt(m.last7)} />
        <StatCard label="Last 30 days" value={fmt(m.last30)} />
        <StatCard label="All time" value={fmt(m.total)} />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border bg-card p-5">
          <h2 className="mb-4 text-xl font-semibold">New subscribers per day</h2>
          <ChartContainer config={{ subs: { label: "Subscribers", color: "var(--chart-3)" } }} className="h-64 w-full">
            <LineChart data={viewTrend}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="date" tickLine={false} axisLine={false} minTickGap={24} />
              <YAxis tickLine={false} axisLine={false} width={36} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line dataKey="subs" type="monotone" stroke="var(--color-subs)" strokeWidth={3} dot={false} />
            </LineChart>
          </ChartContainer>
        </div>
        <div className="rounded-2xl border bg-card p-5">
          <h2 className="mb-4 text-xl font-semibold">Shorts vs long videos by topic</h2>
          <ChartContainer config={{ shorts: { label: "Shorts", color: "var(--chart-1)" }, long: { label: "Long", color: "var(--chart-2)" } }} className="h-64 w-full">
            <BarChart data={topicPerformance}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="topic" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} width={48} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar dataKey="shorts" fill="var(--color-shorts)" radius={8} />
              <Bar dataKey="long" fill="var(--color-long)" radius={8} />
            </BarChart>
          </ChartContainer>
        </div>
      </div>
      <div className="rounded-2xl border bg-card p-5">
        <h2 className="mb-4 text-xl font-semibold">Top performing Shorts</h2>
        <ol className="space-y-2">
          {top.map((v, i) => (
            <li key={v.id} className="flex items-center gap-3 rounded-xl bg-muted p-3">
              <span className="font-display text-xl font-semibold text-primary">#{i + 1}</span>
              <span className="text-2xl">{v.emoji}</span>
              <span className="flex-1 font-semibold">{v.title}</span>
              <span className="text-muted-foreground">{fmt(v.views ?? 0)} views</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
