import React, { useState, useRef, useEffect } from "react";
import {
  Bot,
  Send,
  Sparkles,
  Wand2,
  Lightbulb,
  CheckCircle2,
  ArrowRight,
  Flame,
  Globe,
  RefreshCw,
  User,
  Film,
  Music,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import {
  generateToddlerScript,
  type ToddlerTopic,
  type ToddlerScript,
  type VisualStyle,
  type NarratorTone,
  type LanguageMode,
} from "@/lib/toddler-ai";

interface AssistantMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  generatedScript?: ToddlerScript;
  suggestions?: string[];
}

interface StudioAiAssistantProps {
  onApplyScript: (script: ToddlerScript) => void;
  onClose?: () => void;
}

const QUICK_STARTERS = [
  {
    icon: "🏖️",
    label: "Beach Adventure",
    prompt: "Create a cute beach story about a baby dolphin who helps a lost starfish find the ocean",
  },
  {
    icon: "🚒",
    label: "Vehicle Rescue",
    prompt: "Make a high-energy vehicle short about a smiling baby tractor pulling a friendly puppy from a mud puddle",
  },
  {
    icon: "🍓",
    label: "Fruit Counting",
    prompt: "Generate a bilingual sing-song rhyme counting 5 dancing mangoes wearing funny party hats",
  },
  {
    icon: "🐘",
    label: "Moral Kahani",
    prompt: "Write a heartwarming jungle kahani in Hindi and English about baby elephant Appu sharing his sweet bananas",
  },
  {
    icon: "🦕",
    label: "Mystery Dino Egg",
    prompt: "Design a high-retention Short where a glowing polka-dot dinosaur egg hatches a friendly baby T-Rex",
  },
  {
    icon: "🌙",
    label: "Bedtime Lullaby",
    prompt: "Create a peaceful lullaby bedtime story about sleepy cloud bunnies and the smiling golden moon",
  },
];

export function StudioAiAssistant({ onApplyScript, onClose }: StudioAiAssistantProps) {
  const [messages, setMessages] = useState<AssistantMessage[]>([
    {
      id: "welcome",
      sender: "ai",
      text: "👋 Namaste! I'm Sparky, your AI Toddler Video Copilot for ChinuTV.\n\nI can brainstorm viral video ideas, write bilingual Hindi/English rhymes, and build full 4-scene animated Shorts tailored for 1–4 year olds. What kind of video would you like to create today?",
      suggestions: [
        "🏖️ Beach Story: Baby Dolphin & Starfish",
        "🚒 Vehicle Rescue: Baby Tractor to the rescue",
        "🍓 5 Dancing Yummy Mangoes (Bilingual)",
        "🐘 Moral Kahani: Sharing with friends",
      ],
    },
  ]);

  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Generate an AI response and construct a full Short script
  const handleSendPrompt = async (userPrompt: string) => {
    if (!userPrompt.trim()) return;

    const userMsg: AssistantMessage = {
      id: "usr_" + Date.now(),
      sender: "user",
      text: userPrompt,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Analyze prompt keywords to match topic and parameters
    const lower = userPrompt.toLowerCase();
    let topic: ToddlerTopic = "Beach & Ocean Stories";
    let visualStyle: VisualStyle = "3d_pixar";
    let tone: NarratorTone = "cheerful";
    let language: LanguageMode = "bilingual";

    if (lower.includes("beach") || lower.includes("turtle") || lower.includes("dolphin") || lower.includes("ocean") || lower.includes("crab") || lower.includes("sea")) {
      topic = "Beach & Ocean Stories";
      visualStyle = "3d_pixar";
      language = "bilingual";
    } else if (lower.includes("truck") || lower.includes("tractor") || lower.includes("car") || lower.includes("train") || lower.includes("rescue") || lower.includes("vehicle")) {
      topic = "Vehicles & Rescue Heroes";
      visualStyle = "3d_pixar";
    } else if (lower.includes("elephant") || lower.includes("moral") || lower.includes("kahani") || lower.includes("share") || lower.includes("kindness") || lower.includes("jungle")) {
      topic = "Cute Moral Tales & Kahani";
      language = "bilingual";
    } else if (lower.includes("count") || lower.includes("1 to 5") || lower.includes("number") || lower.includes("fruit") || lower.includes("mango") || lower.includes("strawberr")) {
      topic = "Counting 1 to 10";
      tone = "sing";
      visualStyle = "vibrant_2d";
    } else if (lower.includes("dino") || lower.includes("egg") || lower.includes("hatch")) {
      topic = "Dino Adventures";
      visualStyle = "3d_pixar";
    } else if (lower.includes("bedtime") || lower.includes("sleep") || lower.includes("lullaby") || lower.includes("night") || lower.includes("moon")) {
      topic = "Bedtime";
      tone = "bedtime";
      visualStyle = "pastel_watercolor";
    } else if (lower.includes("animal") || lower.includes("cow") || lower.includes("duck") || lower.includes("sound")) {
      topic = "Animal sounds";
    }

    // Check if custom OpenAI / Anthropic key is stored in localStorage
    let aiResponseText = "";
    try {
      const savedKeys = localStorage.getItem("tinytube_api_keys");
      const parsedKeys = savedKeys ? JSON.parse(savedKeys) : {};

      if (parsedKeys.openai && parsedKeys.openai.startsWith("sk-")) {
        // Attempt live OpenAI completion
        const res = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${parsedKeys.openai}`,
          },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: [
              {
                role: "system",
                content:
                  "You are an expert toddler YouTube channel producer for ChinuTV (@Chinu__tvids). Provide cheerful feedback on the concept and outline why it will retain 1-4 year old toddlers.",
              },
              { role: "user", content: userPrompt },
            ],
            max_tokens: 250,
          }),
        });
        if (res.ok) {
          const gptData = await res.json();
          aiResponseText = gptData.choices?.[0]?.message?.content || "";
        }
      }
    } catch {
      // Fallback to local creative producer logic
    }

    // Generate complete toddler script based on user prompt
    const script = generateToddlerScript({
      topic,
      customIdea: userPrompt,
      ageGroup: "2-3 years",
      tone,
      visualStyle,
      language,
      sceneCount: 4,
    });

    if (!aiResponseText) {
      aiResponseText = `🎉 Brilliant concept! I've engineered a high-retention 4-scene Short based on "${userPrompt}".\n\n✨ **Why this will perform well on ChinuTV:**\n• **Hook:** Starts with a mystery call-out that stops scrolling in the first 2 seconds.\n• **Bilingual SEO:** Dual-language keywords capture both Indian and global toddler searches.\n• **Interactive Cue:** Toddlers get a physical action to participate in!`;
    }

    setIsTyping(false);

    const aiMsg: AssistantMessage = {
      id: "ai_" + Date.now(),
      sender: "ai",
      text: aiResponseText,
      generatedScript: script,
      suggestions: [
        "Make it more playful and silly",
        "Add a bedtime lullaby version",
        "Add counting elements (1 to 5)",
      ],
    };

    setMessages((prev) => [...prev, aiMsg]);
  };

  const handleApply = (script: ToddlerScript) => {
    onApplyScript(script);
    toast.success(`Loaded "${script.title}" into Studio! 🚀`, {
      description: "Characters, scenes, and narration are ready to audition in the phone player.",
    });
    if (onClose) onClose();
  };

  return (
    <div className="flex flex-col h-[650px] w-full rounded-3xl border border-violet-200/80 bg-gradient-to-b from-card via-card to-violet-50/30 shadow-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between border-b bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 px-6 py-4 text-white shadow-sm">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/20 text-white shadow-inner backdrop-blur-md">
            <Bot className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-display text-base font-bold">Sparky — AI Story Copilot</h3>
              <Badge className="bg-amber-400 text-amber-950 text-[10px] font-black uppercase">
                ChinuTV Studio
              </Badge>
            </div>
            <p className="text-xs text-violet-100">
              Generates viral toddler scripts, bilingual rhymes & builds them with 1 click
            </p>
          </div>
        </div>

        {onClose && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-white hover:bg-white/20 text-xs"
          >
            Close
          </Button>
        )}
      </div>

      {/* Chat Messages Log */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            {msg.sender === "ai" && (
              <div className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-violet-600 text-white text-xs shadow-sm">
                <Sparkles className="h-4 w-4" />
              </div>
            )}

            <div
              className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed shadow-sm ${
                msg.sender === "user"
                  ? "bg-violet-600 text-white font-medium rounded-tr-none"
                  : "bg-background border border-violet-100 text-foreground rounded-tl-none space-y-3"
              }`}
            >
              <div className="whitespace-pre-wrap">{msg.text}</div>

              {/* Render Generated Script Card with 1-Click Apply */}
              {msg.generatedScript && (
                <div className="rounded-xl border border-violet-200/80 bg-gradient-to-r from-amber-500/5 via-violet-500/5 to-purple-500/5 p-3.5 space-y-2.5 mt-2">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="bg-violet-100 text-violet-800 border-violet-300 gap-1 text-[10px]">
                      <span>{msg.generatedScript.emoji}</span>
                      <span>{msg.generatedScript.topic}</span>
                    </Badge>
                    <span className="text-[10px] text-muted-foreground font-mono">
                      4 Scenes · ~30s Short
                    </span>
                  </div>

                  <div>
                    <h4 className="font-display font-bold text-sm text-foreground">
                      {msg.generatedScript.title}
                    </h4>
                    <p className="text-[11px] text-muted-foreground line-clamp-1 italic mt-0.5">
                      "{msg.generatedScript.suggestedTitle}"
                    </p>
                  </div>

                  {/* Scene Preview Snapshot */}
                  <div className="grid grid-cols-2 gap-1.5 pt-1">
                    {msg.generatedScript.scenes.slice(0, 2).map((sc, i) => (
                      <div key={i} className="rounded-lg bg-card p-2 border text-[10px]">
                        <span className="font-bold text-primary">Scene {i + 1}: </span>
                        <span className="line-clamp-2 text-muted-foreground">{sc.voiceover}</span>
                      </div>
                    ))}
                  </div>

                  {/* 1-Click Load into Studio Button */}
                  <Button
                    onClick={() => handleApply(msg.generatedScript!)}
                    size="sm"
                    className="w-full gap-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold shadow-pop mt-1"
                  >
                    <Film className="h-4 w-4" /> Load & Create This Video in Studio
                  </Button>
                </div>
              )}

              {/* Prompt Suggestions */}
              {msg.suggestions && msg.suggestions.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1 border-t border-violet-100">
                  {msg.suggestions.map((sugg, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleSendPrompt(sugg)}
                      className="rounded-full bg-violet-100 hover:bg-violet-200 text-violet-800 px-2.5 py-0.5 text-[10px] font-semibold transition"
                    >
                      + {sugg}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {msg.sender === "user" && (
              <div className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-zinc-800 text-white text-xs shadow-sm">
                <User className="h-4 w-4" />
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-3 items-center text-xs text-muted-foreground">
            <div className="grid h-8 w-8 place-items-center rounded-xl bg-violet-600 text-white text-xs animate-pulse">
              <Sparkles className="h-4 w-4" />
            </div>
            <div className="flex gap-1 items-center bg-card border rounded-2xl px-3 py-2">
              <span className="h-2 w-2 rounded-full bg-violet-400 animate-bounce" />
              <span className="h-2 w-2 rounded-full bg-violet-500 animate-bounce [animation-delay:0.2s]" />
              <span className="h-2 w-2 rounded-full bg-violet-600 animate-bounce [animation-delay:0.4s]" />
              <span className="ml-1 text-[11px] font-medium text-violet-700">Sparky is writing your Short...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Starters Carousel */}
      <div className="border-t bg-card/60 px-4 py-2.5 overflow-x-auto">
        <div className="flex gap-2">
          {QUICK_STARTERS.map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSendPrompt(item.prompt)}
              className="flex shrink-0 items-center gap-1.5 rounded-xl border bg-background hover:bg-violet-50 hover:border-violet-300 px-3 py-1.5 text-xs text-foreground font-medium transition shadow-sm"
            >
              <span>{item.icon}</span>
              <span className="font-semibold">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Input Form */}
      <div className="p-4 border-t bg-card">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendPrompt(input);
          }}
          className="flex items-center gap-2"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Sparky: e.g. 'Beach story about a lost baby crab' or '5 dancing apples'..."
            className="flex-1 text-xs bg-background rounded-2xl focus-visible:ring-violet-500"
          />
          <Button
            type="submit"
            disabled={!input.trim() || isTyping}
            className="rounded-2xl bg-violet-600 hover:bg-violet-700 text-white gap-1.5 shadow-pop"
          >
            <Send className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Ask AI</span>
          </Button>
        </form>
      </div>
    </div>
  );
}

