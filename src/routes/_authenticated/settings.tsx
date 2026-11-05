import { createFileRoute } from "@tanstack/react-router";
import { Youtube, KeyRound } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/page-header";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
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

const keys = [
  { name: "YouTube Client ID & Secret", desc: "From Google Cloud Console → Credentials → OAuth client." },
  { name: "AI writing", desc: "Built in — no key needed for scripts and ideas." },
  { name: "Voiceover (text-to-speech)", desc: "e.g. ElevenLabs API key for soft narrator voices." },
  { name: "Visuals", desc: "Built in image generation for kid-friendly scenes." },
];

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
    if (error) { toast.error("Couldn't save your name. Please try again."); return; }
    toast.success("Name saved");
    qc.invalidateQueries({ queryKey: ["account"] });
  };
  return (
    <div className="rounded-2xl border bg-card p-5">
      <p className="mb-1 font-display text-lg font-semibold">Your account</p>
      <p className="mb-4 text-sm text-muted-foreground">{data?.email}</p>
      <div className="flex gap-2">
        <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Display name" maxLength={60} />
        <Button onClick={save} disabled={busy}>Save</Button>
      </div>
    </div>
  );
}

function SettingsPage() {
  const { data: stats, refetch } = useQuery({ queryKey: ["yt-stats"], queryFn: () => getChannelStats() });
  const connect = () => {
    toast("Finish connecting in the new tab, then press Refresh.");
  };
  return (
    <div className="max-w-3xl space-y-6">
      <PageHeader title="Settings" subtitle="Channel connection and service keys." />
      <div className="flex items-center gap-4 rounded-2xl border bg-card p-5">
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground"><Youtube /></span>
        <div className="flex-1">
          <p className="font-display text-lg font-semibold">YouTube channel</p>
          <p className="text-sm text-muted-foreground"><a className="underline" href="https://www.youtube.com/@Chinu__tvids" target="_blank" rel="noreferrer">ChinuTV · @Chinu__tvids</a>{" "}
            {stats?.connected
              ? `— connected as ${stats.title ?? "your channel"} · ${stats.subscribers ?? 0} subscribers · ${stats.views ?? 0} views · ${stats.videos ?? 0} videos`
              : "— not connected yet."}
          </p>
        </div>
        <Button variant="outline" onClick={() => refetch()}>Refresh</Button>
        <Button asChild onClick={connect}>
          <a href="/api/public/youtube/connect" target="_blank" rel="noopener noreferrer">
            {stats?.connected ? "Reconnect" : "Connect channel"}
          </a>
        </Button>
      </div>
      <AccountCard />
      <div className="rounded-2xl border bg-card p-5">
        <p className="mb-3 font-display text-lg font-semibold">Service keys</p>
        <p className="mb-4 text-sm text-muted-foreground">Keys are stored securely on the server, never in the browser.</p>
        <ul className="divide-y">
          {keys.map((k) => (
            <li key={k.name} className="flex items-center gap-3 py-3">
              <KeyRound className="h-4 w-4 text-muted-foreground" />
              <div className="flex-1"><p className="font-semibold">{k.name}</p><p className="text-sm text-muted-foreground">{k.desc}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
