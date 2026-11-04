import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TinyTube Studio — AI video studio for ChinuTV" },
      { name: "description", content: "Sign in to plan, generate and publish toddler-friendly Shorts for ChinuTV." },
      { property: "og:title", content: "TinyTube Studio — AI video studio for ChinuTV" },
      { property: "og:description", content: "Plan, generate and publish toddler-friendly Shorts for ChinuTV." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="flex min-h-[65vh] flex-col items-center justify-center gap-8 text-center">
      <span className="grid h-16 w-16 place-items-center rounded-2xl bg-primary text-3xl">🧸</span>
      <div className="space-y-3">
        <h1 className="font-display text-4xl font-bold">TinyTube Studio</h1>
        <p className="mx-auto max-w-md text-muted-foreground">
          Plan, generate and publish toddler-friendly Shorts for ChinuTV — scripts, voiceovers,
          visuals and a publishing calendar in one place.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5"><Sparkles className="h-4 w-4" /> AI scripts & visuals</span>
          <span className="inline-flex items-center gap-1.5"><Youtube className="h-4 w-4" /> Channel connection</span>
        </div>
      </div>
      <Button asChild size="lg" className="gap-2 text-base">
        <Link to="/auth">Sign in to your studio <ArrowRight /></Link>
      </Button>
      <p className="text-sm text-muted-foreground">
        <a className="underline" href="https://www.youtube.com/@Chinu__tvids" target="_blank" rel="noreferrer">
          ChinuTV · @Chinu__tvids on YouTube
        </a>
      </p>
    </div>
  );
}
