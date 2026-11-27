import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import { toast } from "sonner";
import {
  Sparkles,
  Mic,
  Image as ImageIcon,
  Captions,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  Calendar,
  Save,
  CheckCircle2,
  Plus,
  Trash2,
  Send,
  Wand2,
  Layers,
  Baby,
  Smile,
  Clock,
  Palette,
  Flame,
  Globe,
  Shuffle,
  Lightbulb,
  Music,
  VolumeX,
  Bot,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { PageHeader } from "@/components/page-header";
import {
  generateToddlerScript,
  toddlerTopicList,
  visualStyleOptions,
  toneProfiles,
  trendingConceptsList,
  type ToddlerTopic,
  type AgeGroup,
  type NarratorTone,
  type VisualStyle,
  type LanguageMode,
  type ToddlerScript,
  type ToddlerScene,
  type TrendingConcept,
} from "@/lib/toddler-ai";
import { ToddlerVideoStage } from "@/components/toddler-video-stage";
import { StudioAiAssistant } from "@/components/studio-ai-assistant";
import { toddlerAudio, KIDS_VOICES, type KidsVoiceProfile } from "@/lib/toddler-audio";
import { videoStore } from "@/lib/video-store";

export const Route = createFileRoute("/_authenticated/studio")({
  head: () => ({
    meta: [
      { title: "Video Studio — TinyTube Studio" },
      { name: "description", content: "AI toddler script, voiceover, visuals, and 9:16 Shorts studio." },
      { property: "og:title", content: "Video Studio — TinyTube Studio" },
      { property: "og:description", content: "AI toddler script, voiceover, visuals, and 9:16 Shorts studio." },
    ],
  }),
  component: StudioPage,
});

function StudioPage() {
  const [activeTab, setActiveTab] = useState("single");
  const [injectedScript, setInjectedScript] = useState<ToddlerScript | null>(null);

  const handleApplyFromAssistant = (script: ToddlerScript) => {
    setInjectedScript(script);
    setActiveTab("single");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Video Studio"
        subtitle="Turn toddler curriculum topics into automated 9:16 vertical Shorts with AI scripts, voices, and captions."
      />
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="mb-6 grid w-full max-w-xl grid-cols-3">
          <TabsTrigger value="single" className="gap-2">
            <Sparkles className="h-4 w-4" /> Single Studio
          </TabsTrigger>
          <TabsTrigger value="ai-assistant" className="gap-2 text-violet-700 font-bold">
            <Bot className="h-4 w-4 text-violet-600" /> AI Story Copilot
          </TabsTrigger>
          <TabsTrigger value="bulk" className="gap-2">
            <Layers className="h-4 w-4" /> Bulk Generator
          </TabsTrigger>
        </TabsList>
        <TabsContent value="single">
          <SingleVideoStudio
            injectedScript={injectedScript}
            onOpenAssistant={() => setActiveTab("ai-assistant")}
          />
        </TabsContent>
        <TabsContent value="ai-assistant">
          <div className="max-w-3xl mx-auto">
            <StudioAiAssistant onApplyScript={handleApplyFromAssistant} />
          </div>
        </TabsContent>
        <TabsContent value="bulk">
          <BulkVideoStudio />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function SingleVideoStudio({
  injectedScript,
  onOpenAssistant,
}: {
  injectedScript?: ToddlerScript | null;
  onOpenAssistant?: () => void;
}) {
  const [topic, setTopic] = useState<ToddlerTopic>("Beach & Ocean Stories");
  const [customIdea, setCustomIdea] = useState("");
  const [ageGroup, setAgeGroup] = useState<AgeGroup>("2-3 years");
  const [tone, setTone] = useState<NarratorTone>("cheerful");
  const [visualStyle, setVisualStyle] = useState<VisualStyle>("3d_pixar");
  const [language, setLanguage] = useState<LanguageMode>("bilingual");
  const [voiceProfile, setVoiceProfile] = useState<KidsVoiceProfile>("chinu_hindi");
  const [bgmEnabled, setBgmEnabled] = useState(true);
  const [selectedTrendingId, setSelectedTrendingId] = useState<string>("beach_turtle");
  const [sceneCount, setSceneCount] = useState<number[]>([4]);
  const [speed, setSpeed] = useState<number[]>([0.9]);
  const [captions, setCaptions] = useState(true);
  const [captionStyle, setCaptionStyle] = useState<"yellow" | "sky" | "rainbow" | "white">("yellow");

  // Script state initialized with a trending Beach Story matching @Chinu__tvids
  const [script, setScript] = useState<ToddlerScript>(() =>
    generateToddlerScript({
      topic: "Beach & Ocean Stories",
      customIdea: "Baby sea turtle learns to crawl to the ocean with a friendly crab",
      tone: "cheerful",
      visualStyle: "3d_pixar",
      language: "bilingual",
      sceneCount: 4,
    }),
  );
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);

  // Sync injected script when AI assistant creates one
  useEffect(() => {
    if (injectedScript) {
      setScript(injectedScript);
      setTopic(injectedScript.topic);
      setCustomIdea(injectedScript.title);
      setAgeGroup(injectedScript.ageGroup);
      setTone(injectedScript.tone);
      setVisualStyle(injectedScript.visualStyle);
      if (injectedScript.language) setLanguage(injectedScript.language);
      if (injectedScript.language === "bilingual" || injectedScript.language === "hindi") {
        setVoiceProfile("chinu_hindi");
      }
      setActiveSceneIndex(0);
      toddlerAudio.stopAll();
      setIsPlaying(false);
    }
  }, [injectedScript]);

  // Playback state
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeWord, setActiveWord] = useState("");
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const [scheduleDate, setScheduleDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    d.setHours(10, 0, 0, 0);
    return d.toISOString().slice(0, 16);
  });

  const activeScene = script.scenes[activeSceneIndex] ?? script.scenes[0]!;

  // 1-Click apply a curated trending concept
  const applyTrendingConcept = (concept: TrendingConcept) => {
    setSelectedTrendingId(concept.id);
    setTopic(concept.topic);
    setCustomIdea(concept.customIdea);
    setLanguage(concept.language);
    setTone(concept.suggestedTone);
    setVisualStyle(concept.suggestedStyle);
    if (concept.language === "bilingual" || concept.language === "hindi") {
      setVoiceProfile("chinu_hindi");
    } else {
      setVoiceProfile("sunny");
    }

    toddlerAudio.stopAll();
    setIsPlaying(false);
    const newScript = generateToddlerScript({
      topic: concept.topic,
      customIdea: concept.customIdea,
      ageGroup,
      tone: concept.suggestedTone,
      visualStyle: concept.suggestedStyle,
      language: concept.language,
      sceneCount: sceneCount[0] ?? 4,
    });
    setScript(newScript);
    setActiveSceneIndex(0);
    toast.success(`Loaded "${concept.title}"! 🔥`, {
      description: concept.whyItTrends,
    });
  };

  const handleSurpriseMe = () => {
    const remaining = trendingConceptsList.filter((c) => c.id !== selectedTrendingId);
    const pick = remaining[Math.floor(Math.random() * remaining.length)] ?? trendingConceptsList[0]!;
    applyTrendingConcept(pick);
  };

  // Handle generation
  const handleGenerate = () => {
    toddlerAudio.stopAll();
    setIsPlaying(false);
    const newScript = generateToddlerScript({
      topic,
      customIdea,
      ageGroup,
      tone,
      visualStyle,
      language,
      sceneCount: sceneCount[0] ?? 4,
    });
    setScript(newScript);
    setActiveSceneIndex(0);
    toast.success("New toddler Short script generated! 🎈", {
      description: `Created ${newScript.scenes.length} scenes tailored for ${ageGroup} (${language}).`,
    });
  };

  // Test voice audio
  const handleTestVoice = () => {
    const sampleLine = script.scenes[activeSceneIndex]?.voiceover || "Hello little friend! Welcome to ChinuTV!";
    toast.info(`Auditioning ${KIDS_VOICES[voiceProfile].name}...`, { description: sampleLine });
    toddlerAudio.playSoundEffect("pop");
    toddlerAudio.speakKidsNarration(sampleLine, voiceProfile);
  };

  // Play full 9:16 Shorts preview with real animated video stage, BGM and sound FX
  const togglePlayPreview = async () => {
    if (isPlaying) {
      toddlerAudio.stopAll();
      setIsPlaying(false);
      return;
    }

    setIsPlaying(true);
    if (bgmEnabled) {
      const theme = topic === "Bedtime" || topic === "Nursery rhymes" ? "bedtime" : "cheerful";
      toddlerAudio.startBackgroundMusic(theme);
    }

    const playScene = async (index: number) => {
      if (index >= script.scenes.length) {
        toddlerAudio.stopAll();
        setIsPlaying(false);
        setActiveSceneIndex(0);
        return;
      }

      setActiveSceneIndex(index);
      const sc = script.scenes[index];
      if (!sc) return;

      // Play contextual toddler cartoon sound effect
      if (sc.soundEffect?.toLowerCase().includes("splash")) {
        toddlerAudio.playSoundEffect("splash");
      } else if (sc.soundEffect?.toLowerCase().includes("boing") || sc.soundEffect?.toLowerCase().includes("bounce")) {
        toddlerAudio.playSoundEffect("boing");
      } else if (sc.soundEffect?.toLowerCase().includes("cheer") || sc.soundEffect?.toLowerCase().includes("fanfare") || sc.soundEffect?.toLowerCase().includes("applause")) {
        toddlerAudio.playSoundEffect("cheer");
      } else if (sc.soundEffect?.toLowerCase().includes("sparkle") || sc.soundEffect?.toLowerCase().includes("chime")) {
        toddlerAudio.playSoundEffect("sparkle");
      } else if (sc.soundEffect?.toLowerCase().includes("honk") || sc.soundEffect?.toLowerCase().includes("beep") || sc.soundEffect?.toLowerCase().includes("siren")) {
        toddlerAudio.playSoundEffect("honk");
      } else {
        toddlerAudio.playSoundEffect("pop");
      }

      await toddlerAudio.speakKidsNarration(sc.voiceover, voiceProfile, {
        onWord: (word) => setActiveWord(word),
      });

      // Pause briefly between scenes for pacing
      await new Promise((r) => setTimeout(r, 650));
      playScene(index + 1);
    };

    playScene(activeSceneIndex);
  };

  // Save to drafts
  const handleSaveDraft = () => {
    videoStore.save({
      title: script.title,
      topic: script.topic,
      status: "draft",
      emoji: script.emoji,
      script,
    });
    toast.success("Saved to Drafts! 📝", {
      description: "You can find and manage it in your Content Library.",
    });
  };

  // Queue render
  const handleQueueRender = () => {
    videoStore.save({
      title: script.title,
      topic: script.topic,
      status: "processing",
      renderProgress: 15,
      emoji: script.emoji,
      script,
    });
    toast.success("Video queued for rendering! 🎬", {
      description: "Visual assets, TTS voiceover, and 9:16 vertical render started. See Library.",
    });
  };

  // Schedule video
  const handleConfirmSchedule = () => {
    videoStore.save({
      title: script.title,
      topic: script.topic,
      status: "scheduled",
      scheduledAt: new Date(scheduleDate).toISOString(),
      emoji: script.emoji,
      script,
    });
    setScheduleModalOpen(false);
    toast.success("Scheduled for YouTube publishing! 🚀", {
      description: `Will automatically publish via Vercel Cron on ${new Date(scheduleDate).toLocaleString()}.`,
    });
  };

  // Update scene text
  const updateScene = (index: number, field: keyof ToddlerScene, value: any) => {
    const newScenes = [...script.scenes];
    if (newScenes[index]) {
      newScenes[index] = { ...newScenes[index]!, [field]: value };
      setScript({ ...script, scenes: newScenes });
    }
  };

  // Add scene
  const addScene = () => {
    const nextNum = script.scenes.length + 1;
    const newScene: ToddlerScene = {
      sceneNumber: nextNum,
      voiceover: "Look at that! Can you say it with me? Great job!",
      visualPrompt: `Delightful smiling characters dancing together, ${visualStyleOptions.find((v) => v.id === visualStyle)?.promptSuffix}`,
      suggestedDurationSeconds: 8,
      emoji: "✨",
      bgColor: "from-sky-100 to-amber-100",
    };
    setScript({ ...script, scenes: [...script.scenes, newScene] });
    setActiveSceneIndex(script.scenes.length);
    toast.success(`Scene ${nextNum} added`);
  };

  // Remove scene
  const removeScene = (index: number) => {
    if (script.scenes.length <= 2) {
      toast.error("Shorts need at least 2 scenes");
      return;
    }
    const newScenes = script.scenes.filter((_, i) => i !== index);
    setScript({ ...script, scenes: newScenes });
    setActiveSceneIndex(Math.max(0, index - 1));
  };

  const selectedTopicData = toddlerTopicList.find((t) => t.topic === topic);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      {/* Left Column: Generator Controls & Scene-by-Scene Studio */}
      <div className="space-y-6">
        {/* Trending Viral Concepts Quick Bar (Reference Video Aligned) */}
        <div className="space-y-3 rounded-3xl border border-amber-200/70 bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-rose-500/10 p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-200/50 pb-3">
            <div className="flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-orange-500 text-white shadow-sm">
                <Flame className="h-4 w-4" />
              </span>
              <div>
                <h3 className="font-display text-sm font-bold flex items-center gap-1.5">
                  2026 YouTube Kids Trending Concepts
                  <Badge variant="secondary" className="text-[10px] bg-orange-100 text-orange-700">High Retention</Badge>
                </h3>
                <p className="text-[11px] text-muted-foreground">
                  Pre-optimized for Shorts algorithm, bilingual SEO & toddler engagement (inspired by your Beach Story video!).
                </p>
              </div>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleSurpriseMe}
              className="gap-1.5 bg-background text-xs shadow-sm hover:bg-orange-50 hover:text-orange-600 border-orange-200"
            >
              <Shuffle className="h-3.5 w-3.5 text-orange-500" /> Surprise Me
            </Button>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {trendingConceptsList.map((concept) => {
              const isSelected = selectedTrendingId === concept.id;
              return (
                <button
                  key={concept.id}
                  type="button"
                  onClick={() => applyTrendingConcept(concept)}
                  className={`flex items-center gap-1.5 rounded-2xl px-3 py-1.5 text-xs font-medium transition shadow-sm border ${
                    isSelected
                      ? "bg-orange-600 text-white border-orange-600 shadow-md ring-2 ring-orange-300"
                      : "bg-card text-foreground hover:border-orange-300 hover:bg-orange-50/50"
                  }`}
                >
                  <span>{concept.badge}</span>
                  <span className="font-semibold">{concept.title.split("|")[0]?.trim()}</span>
                </button>
              );
            })}
          </div>

          {/* Active Concept Explanation */}
          {trendingConceptsList.find((c) => c.id === selectedTrendingId) && (
            <div className="rounded-xl bg-background/80 p-2.5 text-xs text-muted-foreground flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border border-orange-200/40">
              <span className="flex items-center gap-1.5 text-foreground font-medium">
                <Lightbulb className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                <span className="text-amber-800 font-semibold">Hook:</span> "{trendingConceptsList.find((c) => c.id === selectedTrendingId)?.hookLine}"
              </span>
              <span className="text-[11px] text-muted-foreground">
                {trendingConceptsList.find((c) => c.id === selectedTrendingId)?.whyItTrends}
              </span>
            </div>
          )}
        </div>

        {/* Step 1: Prompt & Idea Configuration */}
        <div className="space-y-4 rounded-3xl border bg-card p-6 shadow-sm">
          <div className="flex items-center justify-between border-b pb-3">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-primary/10 text-primary">
                <Wand2 className="h-4 w-4" />
              </span>
              <h2 className="font-display text-lg font-bold">1. Toddler Topic & Audience Prompt</h2>
            </div>
            <div className="flex items-center gap-2">
              {onOpenAssistant && (
                <Button
                  type="button"
                  onClick={onOpenAssistant}
                  size="sm"
                  className="gap-1.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-bold text-xs shadow-sm"
                >
                  <Bot className="h-4 w-4" /> Ask AI Copilot
                </Button>
              )}
              <Badge variant="secondary" className="gap-1 hidden sm:flex">
                <Baby className="h-3 w-3" /> ChinuTV Toddler Engine
              </Badge>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Curriculum Topic</Label>
              <Select value={topic} onValueChange={(v) => setTopic(v as ToddlerTopic)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {toddlerTopicList.map((t) => (
                    <SelectItem key={t.topic} value={t.topic}>
                      <span className="mr-2">{t.emoji}</span> {t.topic}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {selectedTopicData && (
                <p className="text-xs text-muted-foreground">{selectedTopicData.description}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label>Custom Concept / Angle (Optional)</Label>
              <Input
                placeholder="e.g. Baby sea turtle and friendly crab adventure"
                value={customIdea}
                onChange={(e) => setCustomIdea(e.target.value)}
              />
              {selectedTopicData && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {selectedTopicData.sampleIdeas.slice(0, 2).map((idea) => (
                    <button
                      key={idea}
                      type="button"
                      onClick={() => setCustomIdea(idea)}
                      className="rounded-full bg-muted px-2.5 py-0.5 text-[11px] text-muted-foreground hover:bg-primary/10 hover:text-primary transition"
                    >
                      + {idea}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label>Target Age Group</Label>
              <Select value={ageGroup} onValueChange={(v) => setAgeGroup(v as AgeGroup)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1-2 years">1-2 Years (Sensory, Sounds & Peek-a-boo)</SelectItem>
                  <SelectItem value="2-3 years">2-3 Years (Words, Actions & Bouncing)</SelectItem>
                  <SelectItem value="3-5 years">3-5 Years (Phonics, Counting & Rhymes)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Visual Animation Style</Label>
              <Select value={visualStyle} onValueChange={(v) => setVisualStyle(v as VisualStyle)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {visualStyleOptions.map((v) => (
                    <SelectItem key={v.id} value={v.id}>
                      {v.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2 md:col-span-2">
              <div className="flex items-center justify-between">
                <Label className="flex items-center gap-1.5">
                  <Globe className="h-3.5 w-3.5 text-primary" /> Channel Language & SEO Style
                </Label>
                <span className="text-[10px] text-muted-foreground font-semibold">Matches @Chinu__tvids</span>
              </div>
              <Select value={language} onValueChange={(v) => setLanguage(v as LanguageMode)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bilingual">
                    🇮🇳 Bilingual (English + Hindi / Hinglish) — Recommended for ChinuTV (Highest Reach)
                  </SelectItem>
                  <SelectItem value="english">
                    🇺🇸 English (Global YouTube Kids) — Universal Nursery & Preschool
                  </SelectItem>
                  <SelectItem value="hindi">
                    🌸 Hindi (प्यारी कहानियाँ और सीख) — Pure Hindi Toddler Stories
                  </SelectItem>
                </SelectContent>
              </Select>
              <p className="text-[11px] text-muted-foreground">
                {language === "bilingual"
                  ? "Generates high-CTR dual titles (e.g. 'Beach Story! 🏖️ | बच्चों के लिए कहानी') and interactive Hindi/English audio cues toddlers love."
                  : language === "hindi"
                  ? "Generates sweet Hindi rhymes, stories, and keywords (#BachonKiKahani #HindiRhymes)."
                  : "Generates clear standard English narration with global phonics and rhyme cues."}
              </p>
            </div>
          </div>

          <div className="grid gap-4 pt-2 md:grid-cols-3">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label className="flex items-center gap-1.5 font-bold">
                  <Mic className="h-3.5 w-3.5 text-primary" /> Kids Narrator Persona
                </Label>
                <button
                  type="button"
                  onClick={handleTestVoice}
                  className="flex items-center gap-1 text-xs text-primary font-semibold hover:underline"
                >
                  <Volume2 className="h-3 w-3" /> Audition
                </button>
              </div>
              <Select value={voiceProfile} onValueChange={(v) => setVoiceProfile(v as KidsVoiceProfile)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.values(KIDS_VOICES).map((item) => (
                    <SelectItem key={item.id} value={item.id}>
                      <span className="mr-2">{item.emoji}</span>
                      <span className="font-semibold">{item.name}</span>
                      <span className="ml-1 text-xs text-muted-foreground">({item.tag})</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-[11px] text-muted-foreground">
                High-pitch cheerful preschool cadence with friendly inflections.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label className="flex items-center gap-1.5 font-bold">
                  <Music className="h-3.5 w-3.5 text-amber-500" /> Cartoon Nursery BGM
                </Label>
                <span className="text-[10px] text-muted-foreground font-mono">Live Synth</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border bg-muted/40 p-2.5">
                <div className="flex items-center gap-2">
                  <Switch checked={bgmEnabled} onCheckedChange={setBgmEnabled} id="bgm-switch" />
                  <Label htmlFor="bgm-switch" className="text-xs font-semibold cursor-pointer">
                    {bgmEnabled ? "🎶 Music Box Tune ON" : "🔇 BGM Muted"}
                  </Label>
                </div>
              </div>
              <p className="text-[11px] text-muted-foreground">
                Synthesized marimba plays softly behind narrator voice.
              </p>
            </div>

            <div className="space-y-2">
              <Label>Scene Count: {sceneCount[0]} scenes (~{(sceneCount[0] ?? 4) * 8}s)</Label>
              <Slider min={3} max={5} step={1} value={sceneCount} onValueChange={setSceneCount} />
              <p className="text-[11px] text-muted-foreground">Optimal duration for YouTube Shorts algorithm</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-4">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Switch checked={captions} onCheckedChange={setCaptions} id="captions-toggle" />
                <Label htmlFor="captions-toggle" className="cursor-pointer">
                  <Captions className="inline h-4 w-4 mr-1 text-primary" /> Auto Bouncy Subtitles
                </Label>
              </div>
              {captions && (
                <div className="flex items-center gap-1.5 text-xs">
                  <span className="text-muted-foreground">Color:</span>
                  {(["yellow", "sky", "rainbow", "white"] as const).map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCaptionStyle(c)}
                      className={`h-5 w-5 rounded-full border ${
                        c === "yellow"
                          ? "bg-amber-300"
                          : c === "sky"
                          ? "bg-sky-400"
                          : c === "rainbow"
                          ? "bg-gradient-to-r from-pink-400 to-amber-300"
                          : "bg-white"
                      } ${captionStyle === c ? "ring-2 ring-primary ring-offset-1" : ""}`}
                      title={c}
                    />
                  ))}
                </div>
              )}
            </div>

            <Button onClick={handleGenerate} size="lg" className="gap-2 shadow-pop">
              <Sparkles className="h-4 w-4" /> Generate Toddler Short
            </Button>
          </div>
        </div>

        {/* Step 2: Scene-by-Scene Studio Pipeline */}
        <div className="space-y-4 rounded-3xl border bg-card p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-accent/20 text-accent-foreground">
                <Palette className="h-4 w-4" />
              </span>
              <div>
                <h2 className="font-display text-lg font-bold">2. Storyboard & Scene Pipeline</h2>
                <p className="text-xs text-muted-foreground">
                  Fine-tune each scene's voiceover, visual prompts, and actions before publishing.
                </p>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={addScene} className="gap-1.5">
              <Plus className="h-3.5 w-3.5" /> Add Scene
            </Button>
          </div>

          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground uppercase font-bold tracking-wider">
              Short Title
            </Label>
            <Input
              value={script.title}
              onChange={(e) => setScript({ ...script, title: e.target.value })}
              className="font-display text-lg font-semibold"
            />
          </div>

          {/* Scene selector tabs */}
          <div className="flex flex-wrap gap-2 pt-2">
            {script.scenes.map((s, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setActiveSceneIndex(idx);
                  toddlerAudio.stopAll();
                  setIsPlaying(false);
                }}
                className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  activeSceneIndex === idx
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                <span>{s.emoji}</span>
                <span>Scene {idx + 1}</span>
                <span className="text-[10px] opacity-75">({s.suggestedDurationSeconds}s)</span>
              </button>
            ))}
          </div>

          {/* Active scene editor */}
          <div className="rounded-2xl border bg-muted/30 p-4 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{activeScene.emoji}</span>
                <span className="font-display font-bold text-base">Scene {activeSceneIndex + 1} Editor</span>
                {activeScene.actionCue && (
                  <Badge variant="outline" className="text-xs bg-card">
                    💡 {activeScene.actionCue}
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    toddlerAudio.playSoundEffect("pop");
                    toddlerAudio.speakKidsNarration(activeScene.voiceover, voiceProfile);
                  }}
                  className="gap-1 text-xs"
                >
                  <Volume2 className="h-3.5 w-3.5" /> Hear Voiceover
                </Button>
                {script.scenes.length > 2 && (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeScene(activeSceneIndex)}
                    className="h-8 w-8 text-destructive"
                    title="Delete scene"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="flex items-center gap-1 text-xs">
                    <Mic className="h-3.5 w-3.5 text-primary" /> Narrator Voiceover Line
                  </Label>
                  <span className="text-[11px] text-muted-foreground">
                    {activeScene.voiceover.split(" ").length} words (~
                    {Math.round(activeScene.voiceover.split(" ").length / 2.2)}s)
                  </span>
                </div>
                <Textarea
                  rows={3}
                  value={activeScene.voiceover}
                  onChange={(e) => updateScene(activeSceneIndex, "voiceover", e.target.value)}
                  placeholder="Clear, simple phrases with friendly tone..."
                  className="bg-card"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="flex items-center gap-1 text-xs">
                    <ImageIcon className="h-3.5 w-3.5 text-primary" /> AI Visual & Scene Prompt
                  </Label>
                  <span className="text-[11px] text-muted-foreground">9:16 Vertical Style</span>
                </div>
                <Textarea
                  rows={3}
                  value={activeScene.visualPrompt}
                  onChange={(e) => updateScene(activeSceneIndex, "visualPrompt", e.target.value)}
                  placeholder="Visual prompt details for AI generator..."
                  className="bg-card text-xs font-mono"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-muted-foreground">
              <div className="flex items-center gap-4">
                <span>⏱️ Suggested duration: {activeScene.suggestedDurationSeconds} seconds</span>
                {activeScene.soundEffect && <span>🔊 SFX: {activeScene.soundEffect}</span>}
              </div>
              <div className="flex items-center gap-1">
                <span>Emoji:</span>
                {["🐥", "🐮", "🍎", "🌈", "⭐", "🎉", "🎈", "🧸"].map((em) => (
                  <button
                    key={em}
                    type="button"
                    onClick={() => updateScene(activeSceneIndex, "emoji", em)}
                    className="p-1 hover:scale-125 transition"
                  >
                    {em}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center justify-end gap-3 border-t pt-4">
            <Button variant="outline" onClick={handleSaveDraft} className="gap-2">
              <Save className="h-4 w-4" /> Save Draft
            </Button>
            <Button
              variant="secondary"
              onClick={() => setScheduleModalOpen(true)}
              className="gap-2"
            >
              <Calendar className="h-4 w-4" /> Schedule Publish
            </Button>
            <Button onClick={handleQueueRender} className="gap-2 shadow-pop">
              <Play className="h-4 w-4" /> Queue 9:16 Render
            </Button>
          </div>
        </div>
      </div>

      {/* Right Column: 9:16 Vertical Shorts Interactive Player Preview */}
      <div className="self-start lg:sticky lg:top-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <p className="text-sm font-bold text-foreground">
              9:16 Living Video Stage
            </p>
          </div>
          <Badge variant="outline" className="text-[11px] font-mono bg-card">
            Scene {activeSceneIndex + 1}/{script.scenes.length}
          </Badge>
        </div>

        {/* 9:16 Phone Mockup */}
        <div className="relative mx-auto aspect-[9/16] w-full max-w-[320px] overflow-hidden rounded-[2.8rem] border-[10px] border-zinc-950 bg-zinc-950 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.4)] ring-1 ring-white/10">
          {/* Top Speaker Notch */}
          <div className="absolute top-2 inset-x-0 mx-auto h-4 w-28 rounded-full bg-zinc-950 z-30 flex items-center justify-center">
            <div className="h-1.5 w-12 rounded-full bg-zinc-800" />
            <div className="ml-2 h-2 w-2 rounded-full bg-zinc-800" />
          </div>

          {/* Full Animated 9:16 Story Stage with Living Characters */}
          <ToddlerVideoStage
            scene={activeScene}
            topic={topic}
            title={script.title}
            isPlaying={isPlaying}
            activeWord={activeWord}
            captionsEnabled={captions}
            captionStyle={captionStyle}
          />

          {/* Bottom Player Controller Bar */}
          <div className="absolute bottom-0 inset-x-0 z-30 flex items-center justify-between bg-zinc-950/90 px-4 py-2.5 backdrop-blur-md text-white border-t border-white/10">
            <button
              type="button"
              onClick={togglePlayPreview}
              className="flex items-center gap-1.5 text-xs font-bold hover:text-amber-400 transition"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-4 w-4 text-amber-400 fill-amber-400" /> Pause
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 text-emerald-400 fill-emerald-400" /> Play Video
                </>
              )}
            </button>
            <div className="flex items-center gap-1.5">
              {script.scenes.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setActiveSceneIndex(i);
                    toddlerAudio.stopAll();
                    setIsPlaying(false);
                  }}
                  className={`h-2 rounded-full transition-all ${
                    activeSceneIndex === i ? "w-6 bg-amber-400" : "w-2 bg-zinc-700 hover:bg-zinc-500"
                  }`}
                  title={`Go to scene ${i + 1}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setBgmEnabled(!bgmEnabled);
                if (isPlaying) {
                  if (bgmEnabled) toddlerAudio.stopBackgroundMusic();
                  else toddlerAudio.startBackgroundMusic();
                }
              }}
              className={`p-1 rounded-full transition ${bgmEnabled ? "text-amber-400" : "text-zinc-500"}`}
              title={bgmEnabled ? "BGM Playing (Click to mute)" : "BGM Muted (Click to enable)"}
            >
              {bgmEnabled ? <Music className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>

        {/* Live Audio Toolbar & Character Voice Badge */}
        <div className="rounded-2xl border bg-card p-3 shadow-sm space-y-2 text-xs">
          <div className="flex items-center justify-between border-b pb-2">
            <span className="font-semibold text-muted-foreground flex items-center gap-1.5">
              <span>{KIDS_VOICES[voiceProfile].emoji}</span>
              <span className="text-foreground">{KIDS_VOICES[voiceProfile].name}</span>
            </span>
            <span className="rounded-full bg-primary/10 px-2 py-0.5 font-bold text-[10px] text-primary">
              {isPlaying ? "🎙️ Speaking..." : "Ready"}
            </span>
          </div>

          <div className="flex items-center justify-between text-[11px] text-muted-foreground">
            <span>Sound FX Preview:</span>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => toddlerAudio.playSoundEffect("splash")}
                className="rounded-lg bg-cyan-100 hover:bg-cyan-200 px-2 py-0.5 text-cyan-800 transition"
                title="Splash sound"
              >
                💦 Splash
              </button>
              <button
                type="button"
                onClick={() => toddlerAudio.playSoundEffect("boing")}
                className="rounded-lg bg-amber-100 hover:bg-amber-200 px-2 py-0.5 text-amber-800 transition"
                title="Boing bounce sound"
              >
                🦘 Boing
              </button>
              <button
                type="button"
                onClick={() => toddlerAudio.playSoundEffect("cheer")}
                className="rounded-lg bg-pink-100 hover:bg-pink-200 px-2 py-0.5 text-pink-800 transition"
                title="Cheer sparkle sound"
              >
                🎉 Cheer
              </button>
            </div>
          </div>
        </div>

        {/* Quick helper note */}
        <p className="text-center text-[11px] text-muted-foreground">
          ✨ Press <strong>Play Video</strong> to watch characters animate and hear the music box tune!
        </p>
      </div>

      {/* Scheduling Modal */}
      <Dialog open={scheduleModalOpen} onOpenChange={setScheduleModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" /> Schedule for YouTube Shorts
            </DialogTitle>
            <DialogDescription>
              Set the exact date and time for Vercel Cron to auto-publish this video to ChinuTV.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Video Title</Label>
              <Input value={script.title} readOnly className="bg-muted font-medium" />
            </div>
            <div className="space-y-2">
              <Label>Publish Date & Time (Local Time)</Label>
              <Input
                type="datetime-local"
                value={scheduleDate}
                onChange={(e) => setScheduleDate(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                Optimal toddler viewing windows: 10:00 AM (morning playtime) or 6:00 PM (dinner wind-down).
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  const d = new Date();
                  d.setDate(d.getDate() + 1);
                  d.setHours(10, 0, 0, 0);
                  setScheduleDate(d.toISOString().slice(0, 16));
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
                  d.setDate(d.getDate() + 2);
                  d.setHours(18, 0, 0, 0);
                  setScheduleDate(d.toISOString().slice(0, 16));
                }}
              >
                In 2 Days 6 PM
              </Button>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setScheduleModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleConfirmSchedule} className="gap-1.5 shadow-pop">
              <CheckCircle2 className="h-4 w-4" /> Confirm & Schedule
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function BulkVideoStudio() {
  const [conceptCount, setConceptCount] = useState<number[]>([4]);
  const [bulkTheme, setBulkTheme] = useState<ToddlerTopic>("Animal sounds");
  const [concepts, setConcepts] = useState<ToddlerScript[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateBulk = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const topicObj = toddlerTopicList.find((t) => t.topic === bulkTheme);
      const sampleIdeas = topicObj?.sampleIdeas || ["Part 1", "Part 2", "Part 3", "Part 4"];
      const count = conceptCount[0] ?? 4;

      const generated: ToddlerScript[] = [];
      for (let i = 0; i < count; i++) {
        const idea = sampleIdeas[i % sampleIdeas.length] || `${bulkTheme} Short #${i + 1}`;
        generated.push(
          generateToddlerScript({
            topic: bulkTheme,
            customIdea: idea,
            ageGroup: "2-3 years",
            tone: i % 2 === 0 ? "cheerful" : "sing",
            sceneCount: 4,
          }),
        );
      }

      setConcepts(generated);
      setIsGenerating(false);
      toast.success(`${count} toddler video concepts generated in parallel! 🎈`);
    }, 400);
  };

  const approveAllToLibrary = () => {
    concepts.forEach((c) => {
      videoStore.save({
        title: c.title,
        topic: c.topic,
        status: "draft",
        emoji: c.emoji,
        script: c,
      });
    });
    toast.success(`Approved all ${concepts.length} concepts to Content Library drafts! 📚`);
  };

  const scheduleNextWeek = () => {
    const today = new Date();
    concepts.forEach((c, idx) => {
      const d = new Date(today);
      d.setDate(d.getDate() + idx + 1);
      d.setHours(10, 0, 0, 0);

      videoStore.save({
        title: c.title,
        topic: c.topic,
        status: "scheduled",
        scheduledAt: d.toISOString(),
        emoji: c.emoji,
        script: c,
      });
    });
    toast.success(`Scheduled ${concepts.length} Shorts sequentially at 10 AM daily! 📅`, {
      description: "View them on your Publishing Calendar.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border bg-card p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2 border-b pb-3">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-primary/10 text-primary">
            <Layers className="h-4 w-4" />
          </span>
          <div>
            <h2 className="font-display text-lg font-bold">Parallel Toddler Content Generator</h2>
            <p className="text-xs text-muted-foreground">
              Generate an entire week of YouTube Shorts concepts across your channel's curriculum.
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="space-y-2">
            <Label>Curriculum Theme Pack</Label>
            <Select value={bulkTheme} onValueChange={(v) => setBulkTheme(v as ToddlerTopic)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {toddlerTopicList.map((t) => (
                  <SelectItem key={t.topic} value={t.topic}>
                    <span className="mr-2">{t.emoji}</span> {t.topic}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Number of Shorts to Generate: {conceptCount[0]}</Label>
            <Slider min={2} max={8} step={1} value={conceptCount} onValueChange={setConceptCount} />
            <p className="text-[11px] text-muted-foreground">Generate 2 to 8 ready-to-publish concepts</p>
          </div>

          <div className="flex items-end">
            <Button
              onClick={handleGenerateBulk}
              disabled={isGenerating}
              size="lg"
              className="w-full gap-2 shadow-pop"
            >
              <Sparkles className="h-4 w-4" /> Generate {conceptCount[0]} Concepts
            </Button>
          </div>
        </div>
      </div>

      {concepts.length > 0 && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-lg font-bold">
              Review Generated Batch ({concepts.length} Shorts)
            </h3>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={approveAllToLibrary}>
                Save All as Drafts
              </Button>
              <Button size="sm" onClick={scheduleNextWeek} className="gap-1.5 shadow-pop">
                <Calendar className="h-4 w-4" /> Auto-Schedule Daily at 10 AM
              </Button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {concepts.map((c, idx) => (
              <div
                key={c.id}
                className="group relative flex flex-col justify-between rounded-2xl border bg-card p-4 shadow-sm hover:shadow-md transition"
              >
                <div className="space-y-3">
                  <div className="relative aspect-[9/16] w-full overflow-hidden rounded-xl bg-gradient-to-b from-sky-100 to-indigo-100 p-4 flex flex-col justify-between text-center">
                    <span className="self-end rounded-full bg-black/40 px-2 py-0.5 text-[10px] text-white">
                      #{idx + 1}
                    </span>
                    <span className="text-6xl animate-bounce">{c.emoji}</span>
                    <div className="rounded-lg bg-black/60 p-2 text-white text-[11px] line-clamp-2">
                      {c.scenes[0]?.voiceover}
                    </div>
                  </div>

                  <div>
                    <Badge variant="secondary" className="text-[11px]">
                      {c.topic}
                    </Badge>
                    <h4 className="mt-1 font-semibold text-sm line-clamp-1">{c.title}</h4>
                    <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                      {c.scenes[1]?.voiceover}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex gap-2 border-t pt-3">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 text-xs"
                    onClick={() => {
                      setConcepts(concepts.filter((_, i) => i !== idx));
                      toast("Concept discarded");
                    }}
                  >
                    Discard
                  </Button>
                  <Button
                    size="sm"
                    className="flex-1 text-xs"
                    onClick={() => {
                      videoStore.save({
                        title: c.title,
                        topic: c.topic,
                        status: "draft",
                        emoji: c.emoji,
                        script: c,
                      });
                      toast.success(`"${c.title}" approved to Library!`);
                    }}
                  >
                    Approve
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
