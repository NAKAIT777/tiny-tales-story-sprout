import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import {
  Pencil,
  Play,
  Pause,
  Trash2,
  Calendar,
  Sparkles,
  Search,
  Filter,
  CheckCircle2,
  ExternalLink,
  Clock,
  Youtube,
  Volume2,
  Copy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { PageHeader, fmt } from "@/components/page-header";
import { useVideoStore, type StoredVideo, type VideoStatus } from "@/lib/video-store";
import { speechEngine } from "@/lib/speech-player";

export const Route = createFileRoute("/_authenticated/library")({
  head: () => ({
    meta: [
      { title: "Content Library — TinyTube Studio" },
      { name: "description", content: "Drafts, rendering, scheduled and published toddler videos." },
      { property: "og:title", content: "Content Library — TinyTube Studio" },
      { property: "og:description", content: "Drafts, rendering, scheduled and published toddler videos." },
    ],
  }),
  component: LibraryPage,
});

const tabConfig: { value: VideoStatus | "all"; label: string }[] = [
  { value: "all", label: "All Videos" },
  { value: "draft", label: "Drafts" },
  { value: "processing", label: "Processing" },
  { value: "scheduled", label: "Scheduled" },
  { value: "published", label: "Published" },
];

function LibraryPage() {
  const navigate = useNavigate();
  const { videos, deleteVideo, publishVideo, scheduleVideo, queueRender } = useVideoStore();

  const [search, setSearch] = useState("");
  const [topicFilter, setTopicFilter] = useState("all");
  const [selectedVideo, setSelectedVideo] = useState<StoredVideo | null>(null);
  const [previewModalOpen, setPreviewModalOpen] = useState(false);
  const [activePreviewScene, setActivePreviewScene] = useState(0);
  const [isPlayingPreview, setIsPlayingPreview] = useState(false);

  // Scheduling dialog
  const [scheduleDialogOpen, setScheduleDialogOpen] = useState(false);
  const [videoToSchedule, setVideoToSchedule] = useState<StoredVideo | null>(null);
  const [scheduleDatetime, setScheduleDatetime] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    d.setHours(10, 0, 0, 0);
    return d.toISOString().slice(0, 16);
  });

  // Filtered videos
  const filteredVideos = videos.filter((v) => {
    const matchesSearch =
      v.title.toLowerCase().includes(search.toLowerCase()) ||
      v.topic.toLowerCase().includes(search.toLowerCase());
    const matchesTopic = topicFilter === "all" || v.topic.toLowerCase() === topicFilter.toLowerCase();
    return matchesSearch && matchesTopic;
  });

  const getCount = (status: VideoStatus | "all") => {
    if (status === "all") return videos.length;
    return videos.filter((v) => v.status === status).length;
  };

  // Preview video handler
  const openPreview = (v: StoredVideo) => {
    setSelectedVideo(v);
    setActivePreviewScene(0);
    setIsPlayingPreview(false);
    speechEngine.stop();
    setPreviewModalOpen(true);
  };

  const togglePreviewAudio = async () => {
    if (!selectedVideo) return;
    if (isPlayingPreview) {
      speechEngine.stop();
      setIsPlayingPreview(false);
      return;
    }

    setIsPlayingPreview(true);
    const scenes = selectedVideo.script?.scenes || [];

    const playScene = async (idx: number) => {
      if (idx >= scenes.length) {
        setIsPlayingPreview(false);
        setActivePreviewScene(0);
        return;
      }
      setActivePreviewScene(idx);
      const scene = scenes[idx];
      if (!scene) return;

      await speechEngine.speak(scene.voiceover, { rate: 0.9 });
      await new Promise((r) => setTimeout(r, 600));

      if (isPlayingPreview) {
        playScene(idx + 1);
      }
    };

    playScene(activePreviewScene);
  };

  // Schedule trigger
  const openScheduleDialog = (v: StoredVideo) => {
    setVideoToSchedule(v);
    setScheduleDialogOpen(true);
  };

  const confirmSchedule = () => {
    if (!videoToSchedule) return;
    scheduleVideo(videoToSchedule.id, new Date(scheduleDatetime).toISOString());
    setScheduleDialogOpen(false);
    toast.success(`Scheduled "${videoToSchedule.title}" for publishing! 📅`, {
      description: `Vercel Cron will auto-upload on ${new Date(scheduleDatetime).toLocaleString()}.`,
    });
  };

  // Direct publish
  const handleDirectPublish = (v: StoredVideo) => {
    publishVideo(v.id);
    toast.success(`Published "${v.title}" to YouTube! 🎉`, {
      description: "Video is now live on ChinuTV with tags #Shorts #ToddlerFun",
    });
  };

  // Duplicate video
  const handleDuplicate = (v: StoredVideo) => {
    // Save copy
    useVideoStore().saveVideo({
      title: `${v.title} (Copy)`,
      topic: v.topic,
      status: "draft",
      emoji: v.emoji,
      script: {
        ...v.script,
        title: `${v.title} (Copy)`,
      },
    });
    toast.success("Short duplicated as draft! 📑");
  };

  // Delete
  const handleDelete = (id: string, title: string) => {
    if (confirm(`Delete "${title}"?`)) {
      deleteVideo(id);
      toast.success("Video deleted");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Content Library"
        subtitle="Manage your toddler Shorts across drafts, rendering, scheduled auto-publish, and live videos."
        actions={
          <Button asChild className="gap-2 shadow-pop">
            <Link to="/studio">
              <Sparkles className="h-4 w-4" /> Create New Short
            </Link>
          </Button>
        }
      />

      {/* Filter and Search Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-card p-4 shadow-sm">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search titles, topics, phonics..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <Select value={topicFilter} onValueChange={setTopicFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="All Topics" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Topics</SelectItem>
              <SelectItem value="Animal sounds">Animal sounds</SelectItem>
              <SelectItem value="Counting 1 to 10">Counting 1 to 10</SelectItem>
              <SelectItem value="Phonics">Phonics</SelectItem>
              <SelectItem value="Nursery rhymes">Nursery rhymes</SelectItem>
              <SelectItem value="Colors">Colors</SelectItem>
              <SelectItem value="Shapes">Shapes</SelectItem>
              <SelectItem value="Routines">Routines</SelectItem>
              <SelectItem value="Bedtime">Bedtime</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Status Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="flex flex-wrap h-auto p-1 bg-muted/60">
          {tabConfig.map((t) => (
            <TabsTrigger key={t.value} value={t.value} className="gap-1.5 py-1.5 px-3">
              <span>{t.label}</span>
              <span className="rounded-full bg-background/80 px-2 py-0.2 text-[11px] font-bold">
                {getCount(t.value)}
              </span>
            </TabsTrigger>
          ))}
        </TabsList>

        {tabConfig.map((t) => {
          const list =
            t.value === "all"
              ? filteredVideos
              : filteredVideos.filter((v) => v.status === t.value);

          return (
            <TabsContent key={t.value} value={t.value} className="mt-6">
              {list.length === 0 ? (
                <div className="flex min-h-[300px] flex-col items-center justify-center rounded-3xl border border-dashed p-8 text-center bg-card/40">
                  <span className="grid h-16 w-16 place-items-center rounded-2xl bg-primary/10 text-3xl">
                    🧸
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold">No videos found</h3>
                  <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                    {search || topicFilter !== "all"
                      ? "Try adjusting your search terms or topic filter."
                      : "Create your first vertical toddler Short in the Video Studio!"}
                  </p>
                  <Button asChild className="mt-4 gap-2">
                    <Link to="/studio">
                      <Sparkles className="h-4 w-4" /> Go to Video Studio
                    </Link>
                  </Button>
                </div>
              ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {list.map((v) => (
                    <div
                      key={v.id}
                      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-card p-4 shadow-sm hover:shadow-md transition duration-200"
                    >
                      <div>
                        {/* 9:16 Thumbnail Card */}
                        <div
                          onClick={() => openPreview(v)}
                          className="relative mb-3 aspect-[9/16] w-full cursor-pointer overflow-hidden rounded-xl bg-gradient-to-b from-sky-100 via-indigo-50 to-amber-100 p-4 shadow-inner flex flex-col justify-between text-center transition group-hover:scale-[1.02]"
                        >
                          <div className="flex items-center justify-between z-10">
                            <Badge
                              variant="secondary"
                              className="bg-white/80 backdrop-blur-md text-xs font-semibold"
                            >
                              {v.topic}
                            </Badge>
                            <span className="rounded-full bg-black/40 px-2 py-0.5 text-[10px] text-white font-mono">
                              9:16
                            </span>
                          </div>

                          <div className="my-auto">
                            <span className="text-6xl drop-shadow-md">{v.emoji}</span>
                          </div>

                          {/* Hover Play Prompt */}
                          <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition backdrop-blur-[2px]">
                            <span className="flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-zinc-900 shadow-lg">
                              <Play className="h-3.5 w-3.5 fill-zinc-900" /> Preview Short
                            </span>
                          </div>

                          {/* Bottom Teaser Line */}
                          <div className="z-10 rounded-lg bg-black/60 p-2 text-white text-[11px] font-medium line-clamp-2 backdrop-blur-sm">
                            {v.script?.scenes?.[0]?.voiceover || v.title}
                          </div>
                        </div>

                        {/* Video Info */}
                        <div className="space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="font-display font-bold text-base leading-snug line-clamp-1">
                              {v.title}
                            </h4>
                          </div>

                          {/* Status Details */}
                          {v.status === "processing" && (
                            <div className="space-y-1 pt-1">
                              <div className="flex items-center justify-between text-xs text-amber-600 font-semibold">
                                <span className="flex items-center gap-1">
                                  <span className="h-2 w-2 rounded-full bg-amber-500 animate-ping" />
                                  Rendering video...
                                </span>
                                <span>{v.renderProgress ?? 45}%</span>
                              </div>
                              <Progress value={v.renderProgress ?? 45} className="h-1.5" />
                            </div>
                          )}

                          {v.status === "scheduled" && (
                            <div className="flex items-center gap-1.5 text-xs text-sky-600 font-medium pt-1">
                              <Clock className="h-3.5 w-3.5" />
                              <span>
                                {v.scheduledAt
                                  ? `Goes live ${new Date(v.scheduledAt).toLocaleDateString([], {
                                      month: "short",
                                      day: "numeric",
                                    })} at ${new Date(v.scheduledAt).toLocaleTimeString([], {
                                      hour: "2-digit",
                                      minute: "2-digit",
                                    })}`
                                  : "Scheduled"}
                              </span>
                            </div>
                          )}

                          {v.status === "published" && (
                            <div className="flex items-center justify-between text-xs text-muted-foreground pt-1">
                              <span className="flex items-center gap-1 text-emerald-600 font-semibold">
                                <CheckCircle2 className="h-3.5 w-3.5" /> Live on YouTube
                              </span>
                              <span className="font-bold">{fmt(v.views ?? 0)} views</span>
                            </div>
                          )}

                          {v.status === "draft" && (
                            <p className="text-xs text-muted-foreground pt-1">
                              Draft saved · {v.script?.scenes?.length || 4} scenes ready
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t pt-3">
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex-1 text-xs gap-1"
                          onClick={() => openPreview(v)}
                        >
                          <Play className="h-3 w-3" /> Preview
                        </Button>

                        {v.status === "draft" && (
                          <Button
                            size="sm"
                            className="flex-1 text-xs gap-1 shadow-sm"
                            onClick={() => {
                              queueRender(v.id);
                              toast.success("Queued for 9:16 rendering!");
                            }}
                          >
                            <Sparkles className="h-3 w-3" /> Render
                          </Button>
                        )}

                        {v.status !== "published" && (
                          <Button
                            size="sm"
                            variant="secondary"
                            className="text-xs px-2"
                            title="Schedule Publish"
                            onClick={() => openScheduleDialog(v)}
                          >
                            <Calendar className="h-3.5 w-3.5" />
                          </Button>
                        )}

                        {v.status === "scheduled" && (
                          <Button
                            size="sm"
                            variant="default"
                            className="text-xs px-2 bg-emerald-600 hover:bg-emerald-700"
                            title="Publish Now"
                            onClick={() => handleDirectPublish(v)}
                          >
                            <Youtube className="h-3.5 w-3.5" />
                          </Button>
                        )}

                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-xs px-2 text-destructive hover:bg-destructive/10"
                          title="Delete"
                          onClick={() => handleDelete(v.id, v.title)}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </TabsContent>
          );
        })}
      </Tabs>

      {/* Interactive 9:16 Shorts Preview Dialog */}
      <Dialog
        open={previewModalOpen}
        onOpenChange={(open) => {
          if (!open) {
            speechEngine.stop();
            setIsPlayingPreview(false);
          }
          setPreviewModalOpen(open);
        }}
      >
        <DialogContent className="sm:max-w-md p-0 overflow-hidden bg-zinc-950 border-zinc-800 text-white">
          {selectedVideo && (
            <div className="relative flex flex-col h-[640px] w-full">
              {/* Top Bar */}
              <div className="z-20 flex items-center justify-between p-4 bg-gradient-to-b from-black/80 to-transparent">
                <div className="flex items-center gap-2">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-xs">
                    🧸
                  </span>
                  <div>
                    <p className="text-xs font-bold leading-tight">ChinuTV</p>
                    <p className="text-[10px] text-zinc-400">@Chinu__tvids</p>
                  </div>
                </div>
                <Badge variant="outline" className="border-white/20 text-white text-[10px]">
                  {selectedVideo.topic}
                </Badge>
              </div>

              {/* Central Video Viewport */}
              <div
                className={`relative flex-1 flex flex-col justify-between p-6 bg-gradient-to-b ${
                  selectedVideo.script?.scenes?.[activePreviewScene]?.bgColor ||
                  "from-sky-200 via-indigo-100 to-amber-100"
                } transition-all duration-500`}
              >
                <div className="flex-1 flex flex-col items-center justify-center text-center">
                  <div
                    className={`grid h-36 w-36 place-items-center rounded-3xl bg-white/70 shadow-2xl backdrop-blur-md transition-transform duration-500 ${
                      isPlayingPreview ? "scale-110 animate-bounce" : "scale-100"
                    }`}
                  >
                    <span className="text-7xl">
                      {selectedVideo.script?.scenes?.[activePreviewScene]?.emoji || selectedVideo.emoji}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-zinc-950 px-2 drop-shadow-sm">
                    {selectedVideo.title}
                  </h3>
                </div>

                {/* Subtitle Box */}
                <div className="z-10 rounded-2xl bg-black/80 p-3.5 text-center backdrop-blur-md border border-white/10 shadow-xl">
                  <p className="font-display text-base font-bold text-amber-300 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                    {selectedVideo.script?.scenes?.[activePreviewScene]?.voiceover ||
                      "Learning fun on ChinuTV!"}
                  </p>
                </div>
              </div>

              {/* Bottom Controller */}
              <div className="z-20 bg-zinc-900 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <Button
                    size="sm"
                    onClick={togglePreviewAudio}
                    className="gap-2 shadow-pop"
                  >
                    {isPlayingPreview ? (
                      <>
                        <Pause className="h-4 w-4" /> Pause
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4" /> Play Short Voiceover
                      </>
                    )}
                  </Button>

                  <div className="flex gap-1.5">
                    {selectedVideo.script?.scenes?.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => {
                          setActivePreviewScene(i);
                          speechEngine.stop();
                          setIsPlayingPreview(false);
                        }}
                        className={`h-2 rounded-full transition-all ${
                          activePreviewScene === i ? "w-6 bg-primary" : "w-2 bg-zinc-700"
                        }`}
                      />
                    ))}
                  </div>

                  <span className="text-xs text-zinc-400 font-mono">
                    Scene {activePreviewScene + 1}/
                    {selectedVideo.script?.scenes?.length || 4}
                  </span>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Scheduling Dialog */}
      <Dialog open={scheduleDialogOpen} onOpenChange={setScheduleDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" /> Schedule Publishing Time
            </DialogTitle>
            <DialogDescription>
              Select the time for automated upload to YouTube via Vercel Cron.
            </DialogDescription>
          </DialogHeader>

          {videoToSchedule && (
            <div className="space-y-4 py-2">
              <div className="space-y-1">
                <Label>Short Title</Label>
                <p className="font-semibold">{videoToSchedule.title}</p>
              </div>

              <div className="space-y-2">
                <Label>Publish Date & Time</Label>
                <Input
                  type="datetime-local"
                  value={scheduleDatetime}
                  onChange={(e) => setScheduleDatetime(e.target.value)}
                />
              </div>

              <div className="flex gap-2 pt-1">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const d = new Date();
                    d.setDate(d.getDate() + 1);
                    d.setHours(10, 0, 0, 0);
                    setScheduleDatetime(d.toISOString().slice(0, 16));
                  }}
                >
                  Tomorrow 10 AM
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const d = new Date();
                    d.setDate(d.getDate() + 3);
                    d.setHours(18, 0, 0, 0);
                    setScheduleDatetime(d.toISOString().slice(0, 16));
                  }}
                >
                  In 3 Days 6 PM
                </Button>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setScheduleDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={confirmSchedule} className="gap-1.5 shadow-pop">
              <CheckCircle2 className="h-4 w-4" /> Save Schedule
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
