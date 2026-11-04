import { createFileRoute, Link } from "@tanstack/react-router";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Sparkles, CalendarPlus, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { StatCard, fmt } from "@/components/page-header";
import { channelMetrics as m, sampleVideos, viewTrend } from "@/lib/sample-data";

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
  const recent = sampleVideos.filter((v) => v.status === "published");
  return (
    <div className="space-y-8">
      <section className="rounded-3xl bg-hero p-8 text-primary-foreground shadow-pop">
        <h1 className="text-4xl font-semibold">Good morning! ☀️</h1>
        <p className="mt-2 max-w-xl opacity-90">2 Shorts go live this week. Make a new one in minutes.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild variant="secondary"><Link to="/studio"><Sparkles /> New video</Link></Button>
          <Button asChild variant="secondary"><Link to="/studio"><Layers /> Bulk generate</Link></Button>
          <Button asChild variant="secondary"><Link to="/calendar"><CalendarPlus /> Schedule</Link></Button>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Views today" value={fmt(m.today)} hint="+13% vs yesterday" />
        <StatCard label="Last 7 days" value={fmt(m.last7)} />
        <StatCard label="Subscribers" value={fmt(m.subscribers)} hint={`+${fmt(m.subGrowth30)} this month`} />
        <StatCard label="Avg views / video" value={fmt(m.avgViewsPerVideo)} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border bg-card p-5 lg:col-span-2">
          <h2 className="mb-4 text-xl font-semibold">Views, last 30 days</h2>
          <ChartContainer config={{ views: { label: "Views", color: "var(--chart-1)" } }} className="h-64 w-full">
            <AreaChart data={viewTrend}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="date" tickLine={false} axisLine={false} minTickGap={24} />
              <YAxis tickLine={false} axisLine={false} width={48} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area dataKey="views" type="monotone" stroke="var(--color-views)" fill="var(--color-views)" fillOpacity={0.25} strokeWidth={3} />
            </AreaChart>
          </ChartContainer>
        </div>
        <div className="rounded-2xl border bg-card p-5">
          <h2 className="mb-4 text-xl font-semibold">Recent Shorts</h2>
          <ul className="space-y-3">
            {recent.map((v) => (
              <li key={v.id} className="flex items-center gap-3">
                <span className="grid h-12 w-9 place-items-center rounded-lg bg-phone text-xl">{v.emoji}</span>
                <div className="flex-1">
                  <p className="font-semibold leading-tight">{v.title}</p>
                  <p className="text-xs text-muted-foreground">{fmt(v.views ?? 0)} views</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

