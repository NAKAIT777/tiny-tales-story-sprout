import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Sparkles, Mic, Image as ImageIcon, Captions, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PageHeader } from "@/components/page-header";
import { draftScript, toddlerTopics } from "@/lib/sample-data";

export const Route = createFileRoute("/_authenticated/studio")({
  head: () => ({
    meta: [
      { title: "Video Studio — TinyTube Studio" },
      { name: "description", content: "Generate toddler scripts, voiceovers, visuals and captions for 9:16 Shorts." },
      { property: "og:title", content: "Video Studio — TinyTube Studio" },
      { property: "og:description", content: "Generate toddler scripts, voiceovers, visuals and captions for 9:16 Shorts." },
    ],
  }),
  component: Studio,
});

type Script = ReturnType<typeof draftScript>;

function Studio() {
  return (
    <div>
      <PageHeader title="Video Studio" subtitle="Turn a toddler topic into a vertical Short." />
      <Tabs defaultValue="single">
        <TabsList><TabsTrigger value="single">Single video</TabsTrigger><TabsTrigger value="bulk">Bulk generate</TabsTrigger></TabsList>
        <TabsContent value="single"><SingleStudio /></TabsContent>
        <TabsContent value="bulk"><BulkStudio /></TabsContent>
      </Tabs>
    </div>
  );
}

function SingleStudio() {
  const [topic, setTopic] = useState<string>("Counting 1 to 10");
  const [idea, setIdea] = useState("");
  const [voice, setVoice] = useState("soft");
  const [speed, setSpeed] = useState<number[]>([0.9]);
  const [captions, setCaptions] = useState(true);
  const [script, setScript] = useState<Script | null>(null);
  const [scene, setScene] = useState(0);

  const generate = () => { setScript(draftScript(topic, idea)); setScene(0); toast.success("Script drafted"); };
  const updateLine = (i: number, key: "lines" | "visuals", val: string) =>
    setScript((s) => s && { ...s, [key]: s[key].map((x, j) => (j === i ? val : x)) });

  return (
    <div className="mt-4 grid gap-6 xl:grid-cols-[1fr_320px]">
      <div className="space-y-6">
        <div className="grid gap-4 rounded-2xl border bg-card p-5 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Topic</Label>
            <Select value={topic} onValueChange={setTopic}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>{toddlerTopics.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Idea (optional)</Label>
            <Input placeholder="e.g. Farm animals on a sunny day" value={idea} onChange={(e) => setIdea(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label><Mic className="inline h-4 w-4" /> Narrator voice</Label>
            <Select value={voice} onValueChange={setVoice}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="soft">Soft & gentle</SelectItem>
                <SelectItem value="cheerful">Cheerful</SelectItem>
                <SelectItem value="sing">Sing-song</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Speaking speed: {(speed[0] ?? 1).toFixed(2)}×</Label>
            <Slider min={0.7} max={1.2} step={0.05} value={speed} onValueChange={setSpeed} />
          </div>
          <div className="flex items-center gap-2"><Switch checked={captions} onCheckedChange={setCaptions} /><Label><Captions className="inline h-4 w-4" /> Auto captions</Label></div>
          <div className="flex justify-end"><Button onClick={generate}><Sparkles /> Generate script</Button></div>
        </div>

        {script && (
          <div className="space-y-3 rounded-2xl border bg-card p-5">
            <Input className="font-display text-lg" value={script.title} onChange={(e) => setScript({ ...script, title: e.target.value })} />
            {script.lines.map((line, i) => (
              <div key={i} onClick={() => setScene(i)} className={`grid gap-2 rounded-xl border p-3 md:grid-cols-2 ${scene === i ? "border-primary bg-muted" : ""}`}>
                <div><Label className="text-xs">Scene {i + 1} · voiceover</Label><Textarea rows={2} value={line} onChange={(e) => updateLine(i, "lines", e.target.value)} /></div>
                <div><Label className="text-xs"><ImageIcon className="inline h-3 w-3" /> Visual prompt</Label><Textarea rows={2} value={script.visuals[i]} onChange={(e) => updateLine(i, "visuals", e.target.value)} /></div>
              </div>
            ))}
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => toast("Saved to Drafts")}>Save draft</Button>
              <Button onClick={() => toast.success("Render queued", { description: "Find it under Processing in the Library." })}><Play /> Render video</Button>
            </div>
          </div>
        )}
      </div>

      <div className="xl:sticky xl:top-6 self-start">
        <p className="mb-2 text-sm font-semibold text-muted-foreground">9:16 preview</p>
        <div className="relative mx-auto aspect-[9/16] w-full max-w-[300px] overflow-hidden rounded-[2rem] border-8 border-foreground bg-phone">
          <div className="grid h-full place-items-center p-6 text-center">
            <span className="text-7xl">{script ? ["☀️", "👀", "✨", "🎉", "🌈"][scene] : "🧸"}</span>
          </div>
          {captions && (
            <div className="absolute inset-x-4 bottom-10 rounded-xl bg-card/90 p-3 text-center font-display text-lg font-semibold">
              {script ? script.lines[scene] : "Your captions appear here"}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function BulkStudio() {
  const [count, setCount] = useState<number[]>([4]);
  const [items, setItems] = useState<Script[]>([]);
  const run = () => {
    setItems(Array.from({ length: count[0] ?? 4 }, (_, i) => draftScript(toddlerTopics[i % toddlerTopics.length] ?? "Colors", "")));
    toast.success(`${count[0]} concepts generated`);
  };
  return (
    <div className="mt-4 space-y-4">
      <div className="flex flex-wrap items-end gap-6 rounded-2xl border bg-card p-5">
        <div className="w-64 space-y-2"><Label>Number of concepts: {count[0]}</Label><Slider min={2} max={12} step={1} value={count} onValueChange={setCount} /></div>
        <Button onClick={run}><Sparkles /> Generate in parallel</Button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((s, i) => (
          <div key={i} className="rounded-2xl border bg-card p-4">
            <div className="mb-3 grid aspect-[9/16] place-items-center rounded-xl bg-phone text-5xl">🎬</div>
            <p className="font-semibold">{s.title}</p>
            <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{s.lines[0]}</p>
            <div className="mt-3 flex gap-2">
              <Button size="sm" variant="outline" onClick={() => setItems(items.filter((_, j) => j !== i))}>Discard</Button>
              <Button size="sm" onClick={() => toast("Approved")}>Approve</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
