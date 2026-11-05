import { createFileRoute } from "@tanstack/react-router";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { PageHeader, StatCard, fmt } from "@/components/page-header";
import { ChannelNotice } from "@/components/channel-notice";
import { summarize, useChannel } from "@/lib/use-channel";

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
  const d = (n: number) => (m.hasDaily ? fmt(n) : "—");
  return (
    <div className="space-y-6">
      <PageHeader title="Analytics" subtitle="How your channel is growing (daily numbers from YouTube arrive about 2 days late)." />
      <ChannelNotice data={data} loading={isLoading} />
      <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
        <StatCard label="Latest day" value={d(m.today)} />
        <StatCard label="Day before" value={d(m.yesterday)} />
        <StatCard label="Last 7 days" value={d(m.last7)} />
        <StatCard label="Last 30 days" value={d(m.last30)} />
        <StatCard label="All time" value={fmt(m.total)} />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border bg-card p-5">
          <h2 className="mb-4 text-xl font-semibold">New subscribers per day</h2>
          {m.hasDaily ? (
            <ChartContainer config={{ subs: { label: "Subscribers", color: "var(--chart-3)" } }} className="h-64 w-full">
              <LineChart data={m.trend}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="date" tickLine={false} axisLine={false} minTickGap={24} />
                <YAxis tickLine={false} axisLine={false} width={36} allowDecimals={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line dataKey="subs" type="monotone" stroke="var(--color-subs)" strokeWidth={3} dot={false} />
              </LineChart>
            </ChartContainer>
          ) : <p className="text-sm text-muted-foreground">No daily data yet.</p>}
        </div>
        <div className="rounded-2xl border bg-card p-5">
          <h2 className="mb-4 text-xl font-semibold">Views per day</h2>
          {m.hasDaily ? (
            <ChartContainer config={{ views: { label: "Views", color: "var(--chart-1)" } }} className="h-64 w-full">
              <BarChart data={m.trend}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="date" tickLine={false} axisLine={false} minTickGap={24} />
                <YAxis tickLine={false} axisLine={false} width={48} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="views" fill="var(--color-views)" radius={6} />
              </BarChart>
            </ChartContainer>
          ) : <p className="text-sm text-muted-foreground">No daily data yet.</p>}
        </div>
      </div>
      <div className="rounded-2xl border bg-card p-5">
        <h2 className="mb-4 text-xl font-semibold">Top performing Shorts</h2>
        <ol className="space-y-2">
          {m.topShorts.map((v, i) => (
            <li key={v.id}>
              <a href={`https://youtu.be/${v.id}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl bg-muted p-3">
                <span className="font-display text-xl font-semibold text-primary">#{i + 1}</span>
                {v.thumb && <img src={v.thumb} alt="" className="h-10 w-16 rounded-md object-cover" />}
                <span className="flex-1 font-semibold">{v.title}</span>
                <span className="text-muted-foreground">{fmt(v.views)} views</span>
              </a>
            </li>
          ))}
          {!m.topShorts.length && <p className="text-sm text-muted-foreground">No Shorts found yet.</p>}
        </ol>
      </div>
    </div>
  );
}
