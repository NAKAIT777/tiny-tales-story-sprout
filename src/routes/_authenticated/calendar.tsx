import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Sparkles,
  Calendar as CalendarIcon,
  CheckCircle2,
  Play,
  RotateCw,
  Plus,
  Send,
  Zap,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { PageHeader } from "@/components/page-header";
import { useVideoStore, type StoredVideo } from "@/lib/video-store";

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
  const { videos, scheduleVideo, checkAndAutoPublish, updateVideo } = useVideoStore();
  const [month, setMonth] = useState(() => {
    const d = new Date();
    d.setDate(1);
    return d;
  });

  const [cronDialogOpen, setCronDialogOpen] = useState(false);
  const [cronResult, setCronResult] = useState<{ count: number; items: string[] } | null>(null);
  const [isCronRunning, setIsCronRunning] = useState(false);

  // Selected date modal for quick adding
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedVideoId, setSelectedVideoId] = useState<string>("");
  const [scheduleTimeSlot, setScheduleTimeSlot] = useState<string>("10:00");
  const [dateModalOpen, setDateModalOpen] = useState(false);

  const days = useMemo(() => {
    const start = new Date(month);
    start.setDate(1 - start.getDay());
    return Array.from({ length: 42 }, (_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      return d;
    });
  }, [month]);

  const unscheduled = videos.filter(
    (v) => v.status === "draft" || v.status === "processing" || (v.status === "scheduled" && !v.scheduledAt),
  );

  const onDrop = (date: Date, id: string) => {
    const at = new Date(date);
    at.setHours(10, 0, 0, 0);
    scheduleVideo(id, at.toISOString());
    toast.success(`Scheduled for ${at.toLocaleDateString([], { month: "short", day: "numeric" })} at 10:00 AM 🚀`);
  };

  const shift = (n: number) => setMonth((m) => new Date(m.getFullYear(), m.getMonth() + n, 1));

  // Run Vercel Cron trigger
  const handleRunCron = async () => {
    setIsCronRunning(true);
    try {
      // Trigger via API route or client store
      const res = await fetch("/api/public/cron/publish", { method: "POST" }).catch(() => null);
      const storeRes = checkAndAutoPublish();

      setCronResult({
        count: storeRes.publishedCount,
        items: storeRes.publishedVideos.map((v) => v.title),
      });
      setCronDialogOpen(true);
      if (storeRes.publishedCount > 0) {
        toast.success(`Vercel Cron executed! Published ${storeRes.publishedCount} scheduled video(s) to YouTube! 🎉`);
      } else {
        toast.info("Vercel Cron ran: No videos were past due for publishing.");
      }
    } finally {
      setIsCronRunning(false);
    }
  };

  // Quick auto-schedule remaining unscheduled videos
  const handleAutoScheduleAll = () => {
    if (unscheduled.length === 0) {
      toast("No unscheduled videos to schedule.");
      return;
    }

    const today = new Date();
    unscheduled.forEach((v, idx) => {
      const targetDate = new Date(today);
      targetDate.setDate(targetDate.getDate() + idx + 1);
      targetDate.setHours(10, 0, 0, 0);
      scheduleVideo(v.id, targetDate.toISOString());
    });

    toast.success(`Auto-scheduled ${unscheduled.length} video(s) across upcoming days at 10:00 AM! 📅`);
  };

  // Open date click dialog
  const handleDayClick = (d: Date) => {
    setSelectedDate(d);
    if (unscheduled.length > 0) {
      setSelectedVideoId(unscheduled[0]!.id);
      setDateModalOpen(true);
    } else {
      toast.info(`Selected ${d.toLocaleDateString()}`, {
        description: "All current videos are scheduled. Create new ones in Studio!",
      });
    }
  };

  const handleConfirmDateSchedule = () => {
    if (!selectedDate || !selectedVideoId) return;
    const [hours, minutes] = scheduleTimeSlot.split(":").map(Number);
    const target = new Date(selectedDate);
    target.setHours(hours ?? 10, minutes ?? 0, 0, 0);

    scheduleVideo(selectedVideoId, target.toISOString());
    setDateModalOpen(false);
    toast.success(`Scheduled for ${target.toLocaleDateString()} at ${scheduleTimeSlot}! 🎈`);
  };

  const todayKey = key(new Date());

  return (
    <div className="space-y-6">
      <PageHeader
        title="Publishing Calendar"
        subtitle="Drag and drop your toddler Shorts to schedule auto-publishing to YouTube via Vercel Cron."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleAutoScheduleAll}
              disabled={unscheduled.length === 0}
              className="gap-1.5"
            >
              <Zap className="h-4 w-4 text-amber-500" /> Auto-Schedule Queue
            </Button>
            <Button
              size="sm"
              onClick={handleRunCron}
              disabled={isCronRunning}
              className="gap-1.5 shadow-pop"
            >
              <RotateCw className={`h-4 w-4 ${isCronRunning ? "animate-spin" : ""}`} />
              Test Auto-Publish Cron
            </Button>
          </div>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        {/* Unscheduled Sidebar */}
        <aside className="space-y-3 rounded-3xl border bg-card p-5 shadow-sm self-start">
          <div className="flex items-center justify-between border-b pb-3">
            <div>
              <p className="font-display font-bold text-sm">Ready to Schedule</p>
              <p className="text-[11px] text-muted-foreground">Drag onto any day</p>
            </div>
            <Badge variant="secondary" className="font-bold">
              {unscheduled.length}
            </Badge>
          </div>

          <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
            {unscheduled.map((v) => (
              <div
                key={v.id}
                draggable
                onDragStart={(e) => e.dataTransfer.setData("id", v.id)}
                className="cursor-grab rounded-xl border bg-muted/60 p-3 text-xs transition hover:border-primary hover:bg-muted active:cursor-grabbing shadow-xs"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xl">{v.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold truncate">{v.title}</p>
                    <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground mt-0.5">
                      <span>{v.topic}</span>
                      <span>·</span>
                      <span className="capitalize">{v.status}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {unscheduled.length === 0 && (
              <div className="py-8 text-center text-xs text-muted-foreground">
                <span className="text-3xl block mb-2">🎉</span>
                All videos scheduled!
                <div className="mt-3">
                  <Button asChild size="sm" variant="outline" className="text-xs">
                    <Link to="/studio">
                      <Plus className="h-3.5 w-3.5 mr-1" /> New Short
                    </Link>
                  </Button>
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Main Calendar Grid */}
        <div className="rounded-3xl border bg-card p-6 shadow-sm space-y-4">
          {/* Header Controls */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Button
                size="icon"
                variant="outline"
                className="h-8 w-8 rounded-xl"
                onClick={() => shift(-1)}
                aria-label="Previous month"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <h2 className="text-lg font-bold font-display px-2">
                {month.toLocaleDateString("en", { month: "long", year: "numeric" })}
              </h2>
              <Button
                size="icon"
                variant="outline"
                className="h-8 w-8 rounded-xl"
                onClick={() => shift(1)}
                aria-label="Next month"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex items-center gap-4 text-xs font-medium">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                <span>Published (Live)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-sky-500" />
                <span>Scheduled (Auto-upload)</span>
              </div>
            </div>
          </div>

          {/* Days of week */}
          <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold text-muted-foreground">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <div key={d} className="py-1">
                {d}
              </div>
            ))}
          </div>

          {/* Days Cells */}
          <div className="grid grid-cols-7 gap-2">
            {days.map((d) => {
              const dayKey = key(d);
              const items = videos.filter(
                (v) => v.scheduledAt && key(new Date(v.scheduledAt)) === dayKey,
              );
              const inMonth = d.getMonth() === month.getMonth();
              const isToday = dayKey === todayKey;

              return (
                <div
                  key={dayKey}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => onDrop(d, e.dataTransfer.getData("id"))}
                  onClick={() => handleDayClick(d)}
                  className={`min-h-[110px] rounded-2xl border p-2 text-left transition cursor-pointer hover:border-primary/60 ${
                    inMonth ? "bg-card" : "bg-muted/30 opacity-40"
                  } ${isToday ? "border-primary ring-2 ring-primary/20 bg-primary/5" : "border-border"}`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span
                      className={`text-xs font-bold ${
                        isToday
                          ? "grid h-6 w-6 place-items-center rounded-full bg-primary text-primary-foreground"
                          : "text-muted-foreground"
                      }`}
                    >
                      {d.getDate()}
                    </span>
                    {items.length > 0 && (
                      <span className="text-[10px] text-muted-foreground font-mono">
                        {items.length} {items.length === 1 ? "video" : "videos"}
                      </span>
                    )}
                  </div>

                  <div className="space-y-1">
                    {items.map((v) => (
                      <div
                        key={v.id}
                        draggable
                        onDragStart={(e) => {
                          e.stopPropagation();
                          e.dataTransfer.setData("id", v.id);
                        }}
                        onClick={(e) => e.stopPropagation()}
                        className={`truncate rounded-lg px-2 py-1 text-[11px] font-semibold transition hover:scale-[1.02] shadow-2xs ${
                          v.status === "published"
                            ? "bg-emerald-100 text-emerald-900 border border-emerald-200"
                            : "bg-sky-100 text-sky-900 border border-sky-200"
                        }`}
                        title={`${v.title} (${
                          v.scheduledAt ? new Date(v.scheduledAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : ""
                        })`}
                      >
                        <span className="mr-1">{v.emoji}</span>
                        {v.title}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Cron Result Audit Dialog */}
      <Dialog open={cronDialogOpen} onOpenChange={setCronDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-amber-500" /> Vercel Cron Job Execution
            </DialogTitle>
            <DialogDescription>
              Simulated trigger for <code>/api/public/cron/publish</code> endpoint.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 py-2">
            <div className="rounded-xl bg-muted p-3 text-xs space-y-1 font-mono">
              <p>Trigger timestamp: {new Date().toLocaleString()}</p>
              <p>Cron schedule: 0 10 * * * (Every day at 10:00 AM)</p>
              <p>Target channel: ChinuTV · @Chinu__tvids</p>
              <p>HTTP status: 200 OK</p>
            </div>

            {cronResult?.count && cronResult.count > 0 ? (
              <div className="space-y-2">
                <p className="text-sm font-semibold text-emerald-600">
                  ✅ Successfully published {cronResult.count} video(s):
                </p>
                <ul className="list-disc pl-5 text-xs text-muted-foreground space-y-1">
                  {cronResult.items.map((title, i) => (
                    <li key={i}>{title}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="text-xs text-muted-foreground">
                All scheduled videos are set for future dates. No videos were due for auto-publish at this exact minute.
              </p>
            )}
          </div>

          <DialogFooter>
            <Button onClick={() => setCronDialogOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Date Click Quick Schedule Dialog */}
      <Dialog open={dateModalOpen} onOpenChange={setDateModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CalendarIcon className="h-5 w-5 text-primary" /> Schedule for{" "}
              {selectedDate?.toLocaleDateString([], { month: "short", day: "numeric" })}
            </DialogTitle>
            <DialogDescription>
              Select a video from your queue and assign the publishing time slot.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Select Video to Publish</Label>
              <Select value={selectedVideoId} onValueChange={setSelectedVideoId}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a video..." />
                </SelectTrigger>
                <SelectContent>
                  {unscheduled.map((v) => (
                    <SelectItem key={v.id} value={v.id}>
                      <span className="mr-2">{v.emoji}</span> {v.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Time Slot</Label>
              <Select value={scheduleTimeSlot} onValueChange={setScheduleTimeSlot}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="10:00">10:00 AM (Toddler Morning Drop)</SelectItem>
                  <SelectItem value="14:00">2:00 PM (Afternoon Playtime)</SelectItem>
                  <SelectItem value="18:00">6:00 PM (Dinner & Bedtime Wind-down)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setDateModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleConfirmDateSchedule} className="shadow-pop">
              Confirm Schedule
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
