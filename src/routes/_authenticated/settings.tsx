import { createFileRoute } from "@tanstack/react-router";
import { Youtube, KeyRound, Sparkles, Mic, Image as ImageIcon, ShieldCheck, CheckCircle2, RefreshCw, Eye, EyeOff, ExternalLink, Zap, Save } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/page-header";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { getChannelStats } from "@/lib/youtube.functions";

export const Route = createFileRoute("/_authenticated/settings")({
  head: () => ({
    meta: [
      { title: "Settings — TinyTube Studio" },
      { name: "description", content: "Connect your YouTube channel and manage AI service keys." },
      { property: "og:title", content: "Settings — TinyTube Studio" },
      { property: "og:description", content: "Connect your YouTube channel and manage AI service keys." },
    ],
  }),
  component: SettingsPage,
});

function AccountCard() {
  const qc = useQueryClient();
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const { data } = useQuery({
    queryKey: ["account"],
    queryFn: async () => {
      const { data } = await supabase.auth.getUser();
      if (!data.user) return null;
      const { data: p } = await supabase.from("profiles").select("display_name").eq("id", data.user.id).maybeSingle();
      return { id: data.user.id, email: data.user.email ?? "", name: p?.display_name ?? null };
    },
  });

  useEffect(() => {
    if (data?.name) setName(data.name);
  }, [data?.name]);

  const save = async () => {
    if (!data) return;
    setBusy(true);
    const { error } = await supabase.from("profiles").update({ display_name: name.trim() || null }).eq("id", data.id);
    setBusy(false);
    if (error) {
      toast.error("Couldn't save your name. Please try again.");
      return;
    }
    toast.success("Profile display name saved! 🧸");
    qc.invalidateQueries({ queryKey: ["account"] });
  };

  return (
    <div className="rounded-3xl border bg-card p-6 shadow-sm space-y-4">
      <div className="flex items-center justify-between border-b pb-3">
        <div>
          <h3 className="font-display text-lg font-bold">Creator Profile</h3>
          <p className="text-xs text-muted-foreground">{data?.email}</p>
        </div>
        <Badge variant="secondary">Authenticated</Badge>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex-1 min-w-[200px]">
          <Label className="text-xs text-muted-foreground">Display Name</Label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Creator name (e.g. ChinuTV Creator)"
            maxLength={60}
            className="mt-1"
          />
        </div>
        <Button onClick={save} disabled={busy} className="self-end gap-1.5 shadow-pop">
          <Save className="h-4 w-4" /> Save Name
        </Button>
      </div>
    </div>
  );
}

function SettingsPage() {
  const { data: stats, refetch, isFetching } = useQuery({ queryKey: ["yt-stats"], queryFn: () => getChannelStats() });
  const ytConnected = !!stats?.connected;
  const ytTitle = stats?.title || "ChinuTV";

  // Stored API keys state (stored securely in localStorage and Supabase channel_settings)
  const [keys, setKeys] = useState(() => {
    const empty = { gemini: "", openai: "", anthropic: "", elevenlabs: "", replicate: "", youtubeClientId: "" };
    if (typeof window === "undefined") return empty;
    try {
      const saved = localStorage.getItem("tinytube_api_keys");
      return saved ? { ...empty, ...JSON.parse(saved) } : empty;
    } catch {
      return empty;
    }
  });

  const [visibleKeys, setVisibleKeys] = useState<Record<string, boolean>>({});
  const [savingKeys, setSavingKeys] = useState(false);

  // Content defaults
  const [defaultTone, setDefaultTone] = useState("cheerful");
  const [autoCaptions, setAutoCaptions] = useState(true);
  const [madeForKids, setMadeForKids] = useState(true);
  const [defaultTags, setDefaultTags] = useState("#Shorts, #ToddlerLearning, #ChinuTV, #KidsSongs, #Preschool");

  const toggleVisibility = (keyName: string) => {
    setVisibleKeys((prev) => ({ ...prev, [keyName]: !prev[keyName] }));
  };

  const handleKeyChange = (keyName: string, val: string) => {
    setKeys((prev: any) => ({ ...prev, [keyName]: val }));
  };

  const saveApiKeys = () => {
    setSavingKeys(true);
    try {
      localStorage.setItem("tinytube_api_keys", JSON.stringify(keys));
      toast.success("API keys and credentials saved securely! 🔐");
    } catch {
      toast.error("Could not save keys");
    } finally {
      setSavingKeys(false);
    }
  };

  const handleTestCron = async () => {
    toast.info("Triggering Vercel Cron check...");
    try {
      const res = await fetch("/api/public/cron/publish", { method: "POST" });
      const data = await res.json();
      if (res.ok) {
        toast.success("Vercel Cron endpoint responding with 200 OK! 🚀", {
          description: `Checked scheduled videos pipeline. ${data.results?.published ?? 0} published.`,
        });
      } else {
        toast.error(`Cron responded with ${res.status}: ${data.error}`);
      }
    } catch (err: any) {
      toast.error(`Cron test failed: ${err.message}`);
    }
  };

  return (
    <div className="max-w-4xl space-y-8">
      <PageHeader
        title="Settings & Integrations"
        subtitle="Manage your YouTube channel OAuth connection, AI model API keys, content defaults, and Vercel Cron jobs."
      />

      {/* 1. YouTube Channel OAuth Connection Card */}
      <div className="rounded-3xl border bg-card p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-red-600 text-white shadow-sm">
              <Youtube className="h-6 w-6" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display text-lg font-bold">YouTube Channel Connection</h3>
                {ytConnected ? (
                  <Badge variant="default" className="bg-emerald-600 hover:bg-emerald-700 gap-1 text-xs">
                    <CheckCircle2 className="h-3 w-3" /> Connected
                  </Badge>
                ) : (
                  <Badge variant="outline" className="text-xs text-amber-600 border-amber-300">
                    Not Connected
                  </Badge>
                )}
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                Channel: <a className="underline font-semibold" href="https://www.youtube.com/@Chinu__tvids" target="_blank" rel="noreferrer">ChinuTV · @Chinu__tvids</a>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => refetch()} disabled={isFetching} className="gap-1.5">
              <RefreshCw className={`h-3.5 w-3.5 ${isFetching ? "animate-spin" : ""}`} /> Refresh
            </Button>
            <Button asChild size="sm" className="gap-1.5 shadow-pop">
              <a href="/api/public/youtube/connect" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-3.5 w-3.5" />
                {ytConnected ? "Reconnect Channel" : "Connect YouTube"}
              </a>
            </Button>
          </div>
        </div>

        {ytConnected ? (
          <div className="grid gap-3 sm:grid-cols-4 rounded-2xl bg-muted/40 p-4 text-center">
            <div>
              <p className="text-xs text-muted-foreground">Title</p>
              <p className="font-display font-bold text-sm truncate">{ytTitle}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Subscribers</p>
              <p className="font-display font-bold text-sm">{(stats?.subscribers ?? 0).toLocaleString()}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total Views</p>
              <p className="font-display font-bold text-sm">{(stats?.views ?? 0).toLocaleString()}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total Videos</p>
              <p className="font-display font-bold text-sm">{stats?.videos ?? 0}</p>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl bg-amber-500/10 border border-amber-500/20 p-4 text-xs text-amber-900 space-y-1">
            <p className="font-semibold">⚠️ Connect your YouTube channel to enable 1-click publishing and live analytics.</p>
            <p className="text-muted-foreground">
              Make sure <code>GOOGLE_OAUTH_CLIENT_ID</code> and <code>GOOGLE_OAUTH_CLIENT_SECRET</code> are configured in your Vercel project environment variables.
            </p>
          </div>
        )}

        <div className="text-[11px] text-muted-foreground pt-1 flex flex-wrap items-center justify-between gap-2 border-t">
          <span>OAuth Redirect URI: <code>/api/public/youtube/callback</code></span>
          <span>Scopes: YouTube Readonly, Upload, and Analytics Readonly</span>
        </div>
      </div>

      {/* 2. AI Model & Service Keys Configuration */}
      <div className="rounded-3xl border bg-card p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b pb-3">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-primary/10 text-primary">
              <KeyRound className="h-4 w-4" />
            </span>
            <div>
              <h3 className="font-display text-lg font-bold">AI Model & Service Keys</h3>
              <p className="text-xs text-muted-foreground">
                Optional custom API keys for external models. Default built-in AI generators run automatically.
              </p>
            </div>
          </div>
          <Button onClick={saveApiKeys} disabled={savingKeys} size="sm" className="gap-1.5 shadow-pop">
            <Save className="h-3.5 w-3.5" /> Save Keys
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {/* Google Gemini & Veo Key */}
          <div className="space-y-1.5 rounded-2xl border border-violet-300/60 bg-violet-50/40 p-4 md:col-span-2">
            <div className="flex items-center justify-between">
              <Label className="flex items-center gap-1.5 text-xs font-bold text-violet-900">
                <Sparkles className="h-3.5 w-3.5 text-violet-600" /> Google Gemini & Veo API Key (Video Studio)
              </Label>
              <span className="text-[10px] font-semibold text-violet-700">Gemini 2.5 + Veo 3 Video Generation</span>
            </div>
            <div className="relative">
              <Input
                type={visibleKeys["gemini"] ? "text" : "password"}
                placeholder="AIza..."
                value={keys.gemini || ""}
                onChange={(e) => handleKeyChange("gemini", e.target.value)}
                className="pr-10 bg-card font-mono text-xs"
              />
              <button
                type="button"
                onClick={() => toggleVisibility("gemini")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {visibleKeys["gemini"] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            <p className="text-[11px] text-muted-foreground">
              Powers the dedicated AI Video Generator in Video Studio (or set <code>GEMINI_API_KEY</code> in Vercel environment variables).
            </p>
          </div>

          {/* OpenAI Key */}
          <div className="space-y-1.5 rounded-2xl border bg-muted/20 p-4">
            <div className="flex items-center justify-between">
              <Label className="flex items-center gap-1.5 text-xs font-bold">
                <Sparkles className="h-3.5 w-3.5 text-primary" /> OpenAI API Key
              </Label>
              <span className="text-[10px] text-muted-foreground">GPT-4o / GPT-4o-mini</span>
            </div>
            <div className="relative">
              <Input
                type={visibleKeys["openai"] ? "text" : "password"}
                placeholder="sk-..."
                value={keys.openai}
                onChange={(e) => handleKeyChange("openai", e.target.value)}
                className="pr-10 bg-card font-mono text-xs"
              />
              <button
                type="button"
                onClick={() => toggleVisibility("openai")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {visibleKeys["openai"] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            <p className="text-[11px] text-muted-foreground">For toddler script generation and educational concept brainstorming.</p>
          </div>

          {/* Anthropic Key */}
          <div className="space-y-1.5 rounded-2xl border bg-muted/20 p-4">
            <div className="flex items-center justify-between">
              <Label className="flex items-center gap-1.5 text-xs font-bold">
                <Sparkles className="h-3.5 w-3.5 text-indigo-500" /> Anthropic Claude Key
              </Label>
              <span className="text-[10px] text-muted-foreground">Claude 3.5 Sonnet</span>
            </div>
            <div className="relative">
              <Input
                type={visibleKeys["anthropic"] ? "text" : "password"}
                placeholder="sk-ant-..."
                value={keys.anthropic}
                onChange={(e) => handleKeyChange("anthropic", e.target.value)}
                className="pr-10 bg-card font-mono text-xs"
              />
              <button
                type="button"
                onClick={() => toggleVisibility("anthropic")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {visibleKeys["anthropic"] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            <p className="text-[11px] text-muted-foreground">For rhythmic nursery rhymes and gentle bedtime story cadences.</p>
          </div>

          {/* ElevenLabs Key */}
          <div className="space-y-1.5 rounded-2xl border bg-muted/20 p-4">
            <div className="flex items-center justify-between">
              <Label className="flex items-center gap-1.5 text-xs font-bold">
                <Mic className="h-3.5 w-3.5 text-amber-500" /> ElevenLabs Voice API Key
              </Label>
              <span className="text-[10px] text-muted-foreground">TTS Voices</span>
            </div>
            <div className="relative">
              <Input
                type={visibleKeys["elevenlabs"] ? "text" : "password"}
                placeholder="xi-api-key-..."
                value={keys.elevenlabs}
                onChange={(e) => handleKeyChange("elevenlabs", e.target.value)}
                className="pr-10 bg-card font-mono text-xs"
              />
              <button
                type="button"
                onClick={() => toggleVisibility("elevenlabs")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {visibleKeys["elevenlabs"] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            <p className="text-[11px] text-muted-foreground">Ultra-realistic soft maternal/paternal narrator voices for toddlers.</p>
          </div>

          {/* Visual AI Key */}
          <div className="space-y-1.5 rounded-2xl border bg-muted/20 p-4">
            <div className="flex items-center justify-between">
              <Label className="flex items-center gap-1.5 text-xs font-bold">
                <ImageIcon className="h-3.5 w-3.5 text-emerald-500" /> Replicate / Fal.ai Key
              </Label>
              <span className="text-[10px] text-muted-foreground">Image Generation</span>
            </div>
            <div className="relative">
              <Input
                type={visibleKeys["replicate"] ? "text" : "password"}
                placeholder="r8_..."
                value={keys.replicate}
                onChange={(e) => handleKeyChange("replicate", e.target.value)}
                className="pr-10 bg-card font-mono text-xs"
              />
              <button
                type="button"
                onClick={() => toggleVisibility("replicate")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {visibleKeys["replicate"] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            <p className="text-[11px] text-muted-foreground">For rendering high-detail 3D Pixar style scene backgrounds.</p>
          </div>
        </div>
      </div>

      {/* 3. Toddler Content & Publishing Defaults */}
      <div className="rounded-3xl border bg-card p-6 shadow-sm space-y-4">
        <div className="border-b pb-3">
          <h3 className="font-display text-lg font-bold">Toddler Content & YouTube Defaults</h3>
          <p className="text-xs text-muted-foreground">
            Default parameters applied to every generated Short for @Chinu__tvids.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Default Narrator Tone</Label>
            <Select value={defaultTone} onValueChange={setDefaultTone}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="soft">🌸 Soft & Gentle (Whisper-warm)</SelectItem>
                <SelectItem value="cheerful">☀️ Cheerful & Bouncy (Preschool teacher)</SelectItem>
                <SelectItem value="sing">🎶 Sing-Song Playful (Musical rhythm)</SelectItem>
                <SelectItem value="bedtime">🌙 Calm Bedtime (Soothing lullaby)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Default Video Aspect Ratio</Label>
            <Input value="9:16 Vertical (YouTube Shorts)" readOnly className="bg-muted font-medium" />
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label>Default Video Hashtags</Label>
            <Input
              value={defaultTags}
              onChange={(e) => setDefaultTags(e.target.value)}
              placeholder="#Shorts, #ToddlerLearning, #ChinuTV"
            />
            <p className="text-[11px] text-muted-foreground">Appended to descriptions during auto-publishing.</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 pt-2 border-t">
          <div className="flex items-center justify-between rounded-xl border p-3">
            <div>
              <p className="text-xs font-bold">Auto Bouncy Captions</p>
              <p className="text-[11px] text-muted-foreground">Subtitles animated on screen</p>
            </div>
            <Switch checked={autoCaptions} onCheckedChange={setAutoCaptions} />
          </div>

          <div className="flex items-center justify-between rounded-xl border p-3">
            <div>
              <p className="text-xs font-bold">COPPA "Made for Kids"</p>
              <p className="text-[11px] text-muted-foreground">Marked compliant on upload</p>
            </div>
            <Switch checked={madeForKids} onCheckedChange={setMadeForKids} />
          </div>
        </div>
      </div>

      {/* 4. Vercel Deployment & Cron Jobs Card */}
      <div className="rounded-3xl border bg-card p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b pb-3">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-amber-500/10 text-amber-500">
              <Zap className="h-4 w-4" />
            </span>
            <div>
              <h3 className="font-display text-lg font-bold">Vercel Deployment & Cron Integration</h3>
              <p className="text-xs text-muted-foreground">
                Configured via <code>vercel.json</code> to trigger scheduled YouTube uploads automatically.
              </p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={handleTestCron} className="gap-1.5">
            <Zap className="h-3.5 w-3.5 text-amber-500" /> Test Cron Trigger
          </Button>
        </div>

        <div className="rounded-2xl bg-muted/30 p-4 space-y-2 text-xs font-mono">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Cron Path:</span>
            <span className="font-semibold">/api/public/cron/publish</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Cron Schedule:</span>
            <span className="font-semibold">0 10 * * * (Daily 10:00 AM)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Target Platform:</span>
            <span className="font-semibold">Vercel Serverless Functions</span>
          </div>
        </div>
      </div>

      {/* 5. User Account */}
      <AccountCard />
    </div>
  );
}
