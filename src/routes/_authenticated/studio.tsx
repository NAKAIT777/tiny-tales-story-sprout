import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { StudioAiAssistant } from "@/components/studio-ai-assistant";

export const Route = createFileRoute("/_authenticated/studio")({
  head: () => ({
    meta: [
      { title: "AI Video Studio — TinyTube Studio" },
      { name: "description", content: "Dedicated AI video generator powered by Gemini & Veo for toddler Shorts and stories." },
      { property: "og:title", content: "AI Video Studio — TinyTube Studio" },
      { property: "og:description", content: "Dedicated AI video generator powered by Gemini & Veo for toddler Shorts and stories." },
    ],
  }),
  component: StudioPage,
});

function StudioPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="AI Video Studio"
        subtitle="Brainstorm toddler video ideas and generate real AI-animated videos from your prompt."
      />
      <StudioAiAssistant />
    </div>
  );
}
