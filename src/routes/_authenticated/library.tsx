import { createFileRoute, Link } from "@tanstack/react-router";
import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader, fmt } from "@/components/page-header";
import { sampleVideos, type VideoStatus } from "@/lib/sample-data";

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

const tabs: { value: VideoStatus; label: string }[] = [
  { value: "draft", label: "Drafts" },
  { value: "processing", label: "Processing" },
  { value: "scheduled", label: "Scheduled" },
  { value: "published", label: "Published" },
];

function LibraryPage() {
  return (
    <div>
      <PageHeader title="Content Library" subtitle="Everything you've made, in one place." actions={<Button asChild><Link to="/studio">New video</Link></Button>} />
      <Tabs defaultValue="draft">
        <TabsList>
          {tabs.map((t) => <TabsTrigger key={t.value} value={t.value}>{t.label} ({sampleVideos.filter((v) => v.status === t.value).length})</TabsTrigger>)}
        </TabsList>
        {tabs.map((t) => (
          <TabsContent key={t.value} value={t.value}>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {sampleVideos.filter((v) => v.status === t.value).map((v) => (
                <div key={v.id} className="rounded-2xl border bg-card p-4 shadow-pop">
                  <div className="mb-3 grid aspect-[9/16] place-items-center rounded-xl bg-phone text-6xl">{v.emoji}</div>
                  <Badge variant="secondary">{v.topic}</Badge>
                  <p className="mt-2 font-semibold">{v.title}</p>
                  {v.status === "processing" && <Progress value={62} className="mt-2" />}
                  {v.scheduledAt && v.status === "scheduled" && <p className="text-sm text-muted-foreground">Goes live {new Date(v.scheduledAt).toLocaleDateString()}</p>}
                  {v.views !== undefined && <p className="text-sm text-muted-foreground">{fmt(v.views)} views</p>}
                  <Button asChild size="sm" variant="outline" className="mt-3 w-full"><Link to="/studio"><Pencil /> Edit</Link></Button>
                </div>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
