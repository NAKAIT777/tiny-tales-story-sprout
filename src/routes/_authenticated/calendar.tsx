import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/page-header";
import { sampleVideos, type Video } from "@/lib/sample-data";

export const Route = createFileRoute("/_authenticated/calendar")({
  head: () => ({
    meta: [
      { title: "Publishing Calendar — TinyTube Studio" },
      { name: "description", content: "Drag and drop videos to schedule automatic YouTube uploads." },
      { property: "og:title", content: "Publishing Calendar — TinyTube Studio" },
      { property: "og:description", content: "Drag and drop videos to schedule automatic YouTube uploads." },
    ],
  }),
  component: CalendarPage,
});

const key = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

function CalendarPage() {
  const [videos, setVideos] = useState<Video[]>(sampleVideos);
  const [month, setMonth] = useState(() => { const d = new Date(); d.setDate(1); return d; });

  const days = useMemo(() => {
    const start = new Date(month); start.setDate(1 - start.getDay());
    return Array.from({ length: 42 }, (_, i) => { const d = new Date(start); d.setDate(start.getDate() + i); return d; });
  }, [month]);

  const unscheduled = videos.filter((v) => v.status === "draft" || v.status === "processing" || (v.status === "scheduled" && !v.scheduledAt));
  const onDrop = (date: Date, id: string) => {
    const at = new Date(date); at.setHours(10, 0, 0, 0);
    setVideos((vs) => vs.map((v) => (v.id === id ? { ...v, status: "scheduled", scheduledAt: at.toISOString() } : v)));
    toast.success(`Scheduled for ${at.toLocaleDateString()} at 10:00`);
  };
  const shift = (n: number) => setMonth((m) => new Date(m.getFullYear(), m.getMonth() + n, 1));

  return (
    <div>
      <PageHeader title="Publishing Calendar" subtitle="Drag a video onto a day. It uploads automatically at 10:00." />
      <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
        <aside className="space-y-2 rounded-2xl border bg-card p-4 self-start">
          <p className="font-display font-semibold">Ready to schedule</p>
          {unscheduled.map((v) => (
            <div key={v.id} draggable onDragStart={(e) => e.dataTransfer.setData("id", v.id)}
              className="cursor-grab rounded-xl border bg-muted p-2 text-sm active:cursor-grabbing">{v.emoji} {v.title}</div>
          ))}
          {unscheduled.length === 0 && <p className="text-sm text-muted-foreground">All scheduled 🎉</p>}
        </aside>
        <div className="rounded-2xl border bg-card p-4">
          <div className="mb-4 flex items-center justify-between">
            <Button size="icon" variant="ghost" onClick={() => shift(-1)} aria-label="Previous month"><ChevronLeft /></Button>
            <h2 className="text-xl font-semibold">{month.toLocaleDateString("en", { month: "long", year: "numeric" })}</h2>
            <Button size="icon" variant="ghost" onClick={() => shift(1)} aria-label="Next month"><ChevronRight /></Button>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-muted-foreground">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => <div key={d} className="py-1">{d}</div>)}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {days.map((d) => {
              const items = videos.filter((v) => v.scheduledAt && key(new Date(v.scheduledAt)) === key(d));
              const inMonth = d.getMonth() === month.getMonth();
              return (
                <div key={key(d)} onDragOver={(e) => e.preventDefault()} onDrop={(e) => onDrop(d, e.dataTransfer.getData("id"))}
                  className={`min-h-24 rounded-lg border p-1 text-left ${inMonth ? "" : "opacity-40"} ${key(d) === key(new Date()) ? "border-primary" : ""}`}>
                  <span className="text-xs font-semibold">{d.getDate()}</span>
                  {items.map((v) => (
                    <div key={v.id} draggable onDragStart={(e) => e.dataTransfer.setData("id", v.id)}
                      className={`mt-1 cursor-grab truncate rounded-md px-1 py-0.5 text-xs ${v.status === "published" ? "bg-secondary text-secondary-foreground" : "bg-accent text-accent-foreground"}`}>
                      {v.emoji} {v.title}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
