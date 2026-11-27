import React, { useState, useRef, useEffect } from "react";
import {
  Bot,
  Send,
  Sparkles,
  Lightbulb,
  Film,
  Download,
  BookmarkPlus,
  CheckCircle2,
  Loader2,
  KeyRound,
  Smartphone,
  Monitor,
  Wand2,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { videoStore } from "@/lib/video-store";
import { generateToddlerScript } from "@/lib/toddler-ai";

interface VideoIdea {
  title: string;
  emoji: string;
  hook: string;
  videoPrompt: string;
}

interface AssistantMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  ideas?: VideoIdea[];
  recommendedPrompt?: string;
  suggestedTitle?: string;
  videoUrl?: string;
  videoTitle?: string;
  videoPrompt?: string;
  aspectRatio?: "9:16" | "16:9";
  isGeneratingVideo?: boolean;
  needsApiKey?: boolean;
}

const QUICK_STARTERS = [
  {
    icon: "💡",
    label: "Suggest 4 Viral Ideas",
    mode: "ideas" as const,
    prompt: "Suggest 4 trending 3D animated toddler Short ideas for ChinuTV (beach, animals, vehicles, or moral stories).",
  },
  {
    icon: "🐢",
    label: "Beach Turtle Story",
    mode: "video" as const,
    prompt:
      "3D Pixar-style animation of a cute baby sea turtle with big sparkling eyes wiggling across golden sand toward gentle turquoise ocean waves while a cheerful red crab waves beside a colorful sandcastle, bright sunny daylight, smooth camera tracking shot, toddler-friendly.",
  },
  {
    icon: "🚒",
    label: "Tractor Rescues Puppy",
    mode: "video" as const,
    prompt:
      "3D Pixar-style animation of a smiling bright red baby tractor driving down a sunny country lane and gently helping a fluffy golden puppy out of a tiny mud puddle, colorful flowers, cheerful cartoon physics, warm sunlight.",
  },
  {
    icon: "🐘",
    label: "Baby Elephant & Mangoes",
    mode: "video" as const,
    prompt:
      "3D Pixar-style animation of an adorable baby elephant wearing a tiny yellow hat happily sharing ripe golden mangoes with a playful monkey under a lush tropical tree, vibrant colors, joyful expressions.",
  },
  {
    icon: "🦕",
    label: "Hatching Dino Egg",
    mode: "video" as const,
    prompt:
      "3D Pixar-style animation of a glowing pastel polka-dot dinosaur egg wobbling and cracking open in a magical flower meadow as a tiny friendly green baby T-Rex pops out with a big smile, sparkles floating in the air.",
  },
];

function getStoredGeminiKey(): string {
  if (typeof window === "undefined") return "";
  try {
    const saved = localStorage.getItem("tinytube_api_keys");
    if (!saved) return "";
    const parsed = JSON.parse(saved);
    return typeof parsed?.gemini === "string" ? parsed.gemini.trim() : "";
  } catch {
    return "";
  }
}

function saveStoredGeminiKey(key: string) {
  if (typeof window === "undefined") return;
  try {
    const saved = localStorage.getItem("tinytube_api_keys");
    const parsed = saved ? JSON.parse(saved) : {};
    localStorage.setItem("tinytube_api_keys", JSON.stringify({ ...parsed, gemini: key.trim() }));
  } catch {
    // ignore storage errors
  }
}

export function StudioAiAssistant() {
  const [messages, setMessages] = useState<AssistantMessage[]>([
    {
      id: "welcome",
      sender: "ai",
      text: "Namaste! I'm Sparky, your dedicated AI Video Generator for ChinuTV.\n\nAsk me for toddler video ideas, or type any story prompt and click Generate Video — I'll create an actual AI-animated video powered by Gemini Veo!",
    },
  ]);

  const [input, setInput] = useState("");
  const [aspectRatio, setAspectRatio] = useState<"9:16" | "16:9">("9:16");
  const [isThinking, setIsThinking] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [inlineKeyInput, setInlineKeyInput] = useState("");
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isThinking, isGenerating]);

  const handleSaveInlineKey = () => {
    if (!inlineKeyInput.trim()) return;
    saveStoredGeminiKey(inlineKeyInput);
    setInlineKeyInput("");
    toast.success("Gemini API key saved! You can now brainstorm ideas and generate AI videos.");
  };

  // Ask Gemini for ideas or prompt refinement
  const handleAskIdeas = async (promptText: string) => {
    const clean = promptText.trim();
    if (!clean || isThinking || isGenerating) return;

    const userMsg: AssistantMessage = {
      id: "usr_" + Date.now(),
      sender: "user",
      text: clean,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsThinking(true);

    try {
      const apiKey = getStoredGeminiKey();
      const history = messages
        .filter((m) => m.id !== "welcome" && !m.isGeneratingVideo)
        .slice(-6)
        .map((m) => ({
          role: m.sender === "user" ? ("user" as const) : ("model" as const),
          text: m.text,
        }));

      const res = await fetch("/api/public/ai/ideas", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ message: clean, history, apiKey: apiKey || undefined }),
      });

      const data = await res.json();
      if (!res.ok) {
        setMessages((prev) => [
          ...prev,
          {
            id: "ai_" + Date.now(),
            sender: "ai",
            text: data.error || "Could not reach Gemini AI.",
            needsApiKey: !!data.needsApiKey,
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: "ai_" + Date.now(),
          sender: "ai",
          text: data.reply || "Here are some video ideas for ChinuTV:",
          ideas: Array.isArray(data.ideas) ? data.ideas : undefined,
          recommendedPrompt: data.recommendedPrompt || undefined,
          suggestedTitle: data.suggestedTitle || undefined,
        },
      ]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: "ai_" + Date.now(),
          sender: "ai",
          text: `Error: ${err?.message || "Network error contacting Gemini."}`,
        },
      ]);
    } finally {
      setIsThinking(false);
    }
  };

  // Generate an actual AI video via Gemini Veo
  const handleGenerateVideo = async (promptText: string, customTitle?: string) => {
    const clean = promptText.trim();
    if (!clean || isGenerating || isThinking) return;

    const userMsg: AssistantMessage = {
      id: "usr_" + Date.now(),
      sender: "user",
      text: `🎬 Generate AI Video: ${clean}`,
    };

    const loadingMsgId = "vid_" + Date.now();
    const loadingMsg: AssistantMessage = {
      id: loadingMsgId,
      sender: "ai",
      text: "Generating your AI video with Gemini Veo... This usually takes 30–90 seconds.",
      isGeneratingVideo: true,
      videoPrompt: clean,
      videoTitle: customTitle || clean.slice(0, 60),
      aspectRatio,
    };

    setMessages((prev) => [...prev, userMsg, loadingMsg]);
    setInput("");
    setIsGenerating(true);

    try {
      const apiKey = getStoredGeminiKey();
      const startRes = await fetch("/api/public/ai/generate-video", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          prompt: clean,
          aspectRatio,
          apiKey: apiKey || undefined,
        }),
      });

      const startData = await startRes.json();
      if (!startRes.ok) {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === loadingMsgId
              ? {
                  ...m,
                  isGeneratingVideo: false,
                  text: startData.error || "Could not start video generation.",
                  needsApiKey: !!startData.needsApiKey,
                }
              : m,
          ),
        );
        return;
      }

      const operationName = startData.operationName as string;
      const modelUsed = startData.model as string;

      const formatVideoUrl = (rawUrl: string) =>
        apiKey && rawUrl.startsWith("/api/") ? `${rawUrl}&key=${encodeURIComponent(apiKey)}` : rawUrl;

      if (startData.done && startData.videoUrl) {
        const finalUrl = formatVideoUrl(startData.videoUrl as string);
        setMessages((prev) =>
          prev.map((m) =>
            m.id === loadingMsgId
              ? {
                  ...m,
                  isGeneratingVideo: false,
                  text: `Your AI video is ready! (Generated with ${modelUsed})`,
                  videoUrl: finalUrl,
                }
              : m,
          ),
        );
        toast.success("AI Video generated! 🎉");
        return;
      }

      // Poll until done (max ~4 minutes)
      for (let attempt = 0; attempt < 48; attempt++) {
        await new Promise((r) => setTimeout(r, 5000));

        const pollRes = await fetch(
          `/api/public/ai/generate-video?operationName=${encodeURIComponent(operationName)}`,
          apiKey ? { headers: { "x-gemini-api-key": apiKey } } : undefined,
        );

        const pollData = await pollRes.json();
        if (!pollRes.ok || pollData.error) {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === loadingMsgId
                ? {
                    ...m,
                    isGeneratingVideo: false,
                    text: pollData.error || "Video generation failed.",
                  }
                : m,
            ),
          );
          return;
        }

        if (pollData.done && pollData.videoUrl) {
          const finalUrl = formatVideoUrl(pollData.videoUrl as string);

          setMessages((prev) =>
            prev.map((m) =>
              m.id === loadingMsgId
                ? {
                    ...m,
                    isGeneratingVideo: false,
                    text: `Your AI video is ready! (Generated with ${modelUsed})`,
                    videoUrl: finalUrl,
                  }
                : m,
            ),
          );
          toast.success("AI Video generated! 🎉");
          return;
        }
      }

      setMessages((prev) =>
        prev.map((m) =>
          m.id === loadingMsgId
            ? {
                ...m,
                isGeneratingVideo: false,
                text: "Video generation timed out. Please try a shorter or simpler prompt.",
              }
            : m,
        ),
      );
    } catch (err: any) {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === loadingMsgId
            ? {
                ...m,
                isGeneratingVideo: false,
                text: `Error: ${err?.message || "Failed to generate video."}`,
              }
            : m,
        ),
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveToLibrary = (msg: AssistantMessage) => {
    if (!msg.videoUrl) return;
    const title = msg.videoTitle || "AI Generated Toddler Video";
    const fallbackScript = generateToddlerScript({
      topic: "Beach & Ocean Stories",
      customIdea: msg.videoPrompt || title,
      ageGroup: "2-3 years",
      tone: "cheerful",
      visualStyle: "3d_pixar",
      language: "bilingual",
      sceneCount: 4,
    });

    videoStore.save({
      title,
      topic: "AI Video",
      status: "draft",
      emoji: "🎬",
      videoUrl: msg.videoUrl,
      script: fallbackScript,
    });

    setSavedIds((prev) => ({ ...prev, [msg.id]: true }));
    toast.success("Saved to Content Library!");
  };

  return (
    <div className="flex flex-col h-[calc(100vh-11rem)] min-h-[580px] w-full rounded-3xl border border-violet-200/80 bg-gradient-to-b from-card via-card to-violet-50/20 shadow-lg overflow-hidden">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 px-6 py-4 text-white">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/20 text-white shadow-inner backdrop-blur-md">
            <Bot className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-display text-base font-bold">Sparky — Gemini AI Video Studio</h3>
              <Badge className="bg-amber-400 text-amber-950 text-[10px] font-black uppercase">
                Veo AI
              </Badge>
            </div>
            <p className="text-xs text-violet-100">
              Suggests toddler video ideas & generates real AI videos from your prompt
            </p>
          </div>
        </div>

        {/* Aspect Ratio Selector */}
        <div className="flex items-center gap-1 rounded-xl bg-white/15 p-1 backdrop-blur-sm">
          <button
            type="button"
            onClick={() => setAspectRatio("9:16")}
            className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
              aspectRatio === "9:16" ? "bg-white text-violet-700 shadow-sm" : "text-white/90 hover:bg-white/10"
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" /> 9:16 Shorts
          </button>
          <button
            type="button"
            onClick={() => setAspectRatio("16:9")}
            className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
              aspectRatio === "16:9" ? "bg-white text-violet-700 shadow-sm" : "text-white/90 hover:bg-white/10"
            }`}
          >
            <Monitor className="h-3.5 w-3.5" /> 16:9 Wide
          </button>
        </div>
      </div>

      {/* Quick Starters */}
      <div className="border-b bg-muted/30 px-4 py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
        <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider shrink-0 flex items-center gap-1">
          <Lightbulb className="h-3.5 w-3.5 text-amber-500" /> Quick Start:
        </span>
        {QUICK_STARTERS.map((starter) => (
          <button
            key={starter.label}
            type="button"
            disabled={isThinking || isGenerating}
            onClick={() =>
              starter.mode === "ideas"
                ? handleAskIdeas(starter.prompt)
                : handleGenerateVideo(starter.prompt, starter.label)
            }
            className="shrink-0 flex items-center gap-1.5 rounded-full border bg-card px-3 py-1 text-xs font-semibold text-foreground hover:border-violet-400 hover:bg-violet-50 hover:text-violet-700 transition-colors shadow-xs disabled:opacity-50"
          >
            <span>{starter.icon}</span>
            <span>{starter.label}</span>
          </button>
        ))}
      </div>

      {/* Messages Feed */}
      <div className="flex-1 overflow-y-auto p-5 space-y-5">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 ${msg.sender === "user" ? "flex-row-reverse" : "flex-row"}`}
          >
            <div
              className={`grid h-8 w-8 shrink-0 place-items-center rounded-full shadow-xs ${
                msg.sender === "user"
                  ? "bg-primary text-primary-foreground"
                  : "bg-gradient-to-br from-violet-500 to-indigo-600 text-white"
              }`}
            >
              {msg.sender === "user" ? <User className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
            </div>

            <div className={`max-w-[85%] space-y-3 ${msg.sender === "user" ? "items-end" : "items-start"} flex flex-col`}>
              <div
                className={`rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line shadow-xs ${
                  msg.sender === "user"
                    ? "bg-primary text-primary-foreground rounded-tr-sm"
                    : "bg-card border text-foreground rounded-tl-sm"
                }`}
              >
                {msg.isGeneratingVideo && (
                  <div className="flex items-center gap-2.5 text-violet-700 font-medium">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>{msg.text}</span>
                  </div>
                )}
                {!msg.isGeneratingVideo && msg.text}
              </div>

              {/* Inline API key setup if missing */}
              {msg.needsApiKey && (
                <div className="w-full rounded-2xl border border-amber-300 bg-amber-50/70 p-4 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
                    <KeyRound className="h-4 w-4 text-amber-600" />
                    Connect Google Gemini API Key to enable AI Ideas & Veo Video Generation
                  </div>
                  <div className="flex gap-2">
                    <Input
                      type="password"
                      value={inlineKeyInput}
                      onChange={(e) => setInlineKeyInput(e.target.value)}
                      placeholder="Paste your Gemini API key (AIza...)"
                      className="bg-white text-xs font-mono"
                    />
                    <Button size="sm" onClick={handleSaveInlineKey} className="shrink-0">
                      Save Key
                    </Button>
                  </div>
                  <p className="text-[11px] text-amber-800">
                    Or add <code>GEMINI_API_KEY</code> in your Vercel project environment variables.
                  </p>
                </div>
              )}

              {/* Recommended Prompt Ready to Render */}
              {msg.recommendedPrompt && (
                <div className="w-full rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50/80 to-indigo-50/60 p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-violet-900 flex items-center gap-1.5">
                      <Wand2 className="h-3.5 w-3.5 text-violet-600" />
                      {msg.suggestedTitle || "Ready AI Video Prompt"}
                    </span>
                    <Badge variant="outline" className="text-[10px] bg-white">
                      {aspectRatio}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed bg-white/80 rounded-xl p-2.5 border">
                    {msg.recommendedPrompt}
                  </p>
                  <Button
                    size="sm"
                    disabled={isGenerating}
                    onClick={() => handleGenerateVideo(msg.recommendedPrompt!, msg.suggestedTitle)}
                    className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-bold gap-2"
                  >
                    <Film className="h-4 w-4" />
                    Generate This AI Video
                  </Button>
                </div>
              )}

              {/* Suggested Ideas Grid */}
              {msg.ideas && msg.ideas.length > 0 && (
                <div className="grid gap-2.5 sm:grid-cols-2 w-full">
                  {msg.ideas.map((idea, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border bg-card p-3.5 space-y-2 shadow-xs hover:border-violet-300 transition"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{idea.emoji}</span>
                        <h4 className="font-display text-xs font-bold leading-tight">{idea.title}</h4>
                      </div>
                      <p className="text-[11px] text-muted-foreground leading-snug">{idea.hook}</p>
                      <Button
                        size="sm"
                        variant="secondary"
                        disabled={isGenerating}
                        onClick={() => handleGenerateVideo(idea.videoPrompt, idea.title)}
                        className="w-full h-8 text-xs font-semibold gap-1.5 bg-violet-100 text-violet-800 hover:bg-violet-200"
                      >
                        <Sparkles className="h-3.5 w-3.5" /> Generate AI Video
                      </Button>
                    </div>
                  ))}
                </div>
              )}

              {/* Generated Video Player Card */}
              {msg.videoUrl && (
                <div className="w-full max-w-sm rounded-2xl border border-violet-200 bg-card p-3 space-y-3 shadow-md">
                  <div
                    className={`overflow-hidden rounded-xl bg-black ${
                      msg.aspectRatio === "16:9" ? "aspect-video" : "aspect-[9/16] max-h-[420px] mx-auto"
                    }`}
                  >
                    <video
                      src={msg.videoUrl}
                      controls
                      autoPlay
                      loop
                      playsInline
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={msg.videoUrl}
                      download={`${(msg.videoTitle || "tinytube-ai-video").replace(/[^a-z0-9-_]/gi, "_")}.mp4`}
                      className="flex-1"
                    >
                      <Button size="sm" variant="outline" className="w-full gap-1.5 text-xs font-semibold">
                        <Download className="h-3.5 w-3.5" /> Download MP4
                      </Button>
                    </a>
                    <Button
                      size="sm"
                      disabled={!!savedIds[msg.id]}
                      onClick={() => handleSaveToLibrary(msg)}
                      className="flex-1 gap-1.5 text-xs font-semibold"
                    >
                      {savedIds[msg.id] ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" /> Saved
                        </>
                      ) : (
                        <>
                          <BookmarkPlus className="h-3.5 w-3.5" /> Save to Library
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}

        {isThinking && (
          <div className="flex gap-3">
            <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-white">
              <Sparkles className="h-4 w-4 animate-spin" />
            </div>
            <div className="rounded-2xl rounded-tl-sm border bg-card px-4 py-3 text-xs text-muted-foreground flex items-center gap-2">
              <span className="animate-pulse font-medium">Sparky is brainstorming...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleAskIdeas(input);
        }}
        className="border-t bg-card p-3.5 flex flex-wrap sm:flex-nowrap items-center gap-2"
      >
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask for video ideas OR describe a scene to generate an AI video..."
          className="flex-1 rounded-xl border-violet-200 focus-visible:ring-violet-500"
          disabled={isThinking || isGenerating}
        />
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Button
            type="submit"
            variant="outline"
            disabled={!input.trim() || isThinking || isGenerating}
            className="flex-1 sm:flex-initial rounded-xl gap-1.5 font-semibold"
          >
            <Send className="h-4 w-4" />
            Suggest / Refine
          </Button>
          <Button
            type="button"
            disabled={!input.trim() || isThinking || isGenerating}
            onClick={() => handleGenerateVideo(input)}
            className="flex-1 sm:flex-initial rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white shadow-sm gap-1.5 font-semibold"
          >
            <Sparkles className="h-4 w-4" />
            Generate Video
          </Button>
        </div>
      </form>
    </div>
  );
}
