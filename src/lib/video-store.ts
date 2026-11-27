import { useEffect, useState } from "react";
import { type ToddlerScript } from "./toddler-ai";

export type VideoStatus = "draft" | "processing" | "scheduled" | "published";

export interface StoredVideo {
  id: string;
  title: string;
  topic: string;
  status: VideoStatus;
  script: ToddlerScript;
  renderProgress?: number | undefined; // 0 - 100 when status === "processing"
  scheduledAt?: string | undefined; // ISO date string
  publishedAt?: string | undefined; // ISO date string
  youtubeVideoId?: string | undefined;
  videoUrl?: string | undefined;
  views?: number | undefined;
  emoji: string;
  likes?: number | undefined;
  createdAt: string;
  updatedAt: string;
}

const STORAGE_KEY = "tinytube_stored_videos_v2";

const today = new Date();
const dayOffset = (offset: number, hours = 10) => {
  const d = new Date(today);
  d.setDate(d.getDate() + offset);
  d.setHours(hours, 0, 0, 0);
  return d.toISOString();
};

const initialSampleVideos: StoredVideo[] = [
  {
    id: "vid-1",
    title: "Counting Ducks 1 to 10",
    topic: "Counting 1 to 10",
    status: "published",
    views: 48210,
    likes: 3120,
    emoji: "🦆",
    scheduledAt: dayOffset(-6),
    publishedAt: dayOffset(-6),
    youtubeVideoId: "dQw4w9WgXcQ",
    createdAt: dayOffset(-7),
    updatedAt: dayOffset(-6),
    script: {
      id: "s1",
      title: "Counting Ducks 1 to 10",
      topic: "Counting 1 to 10",
      ageGroup: "2-3 years",
      tone: "cheerful",
      visualStyle: "3d_pixar",
      totalDurationSeconds: 32,
      suggestedTitle: "Count 1 to 10 with Quacking Ducks! 🦆 #Shorts",
      description: "Learn counting 1 to 10 with adorable baby ducklings!",
      hashtags: ["#Shorts", "#ToddlerCounting", "#BabyDucklings"],
      emoji: "🦆",
      learningGoal: "Number recognition 1 to 10",
      scenes: [
        {
          sceneNumber: 1,
          voiceover: "Look at the sunny blue pond! How many little ducks are swimming?",
          visualPrompt: "Sunny sparkling pond with water lilies and green hills, 3d pixar style",
          suggestedDurationSeconds: 8,
          emoji: "🦆",
          soundEffect: "Quack quack",
          bgColor: "from-sky-100 to-emerald-100",
        },
        {
          sceneNumber: 2,
          voiceover: "One, two, three little ducks! Quack quack quack!",
          visualPrompt: "Three fluffy yellow ducklings paddling happily in a line, 3d pixar style",
          suggestedDurationSeconds: 8,
          emoji: "🐥",
          soundEffect: "Water splash",
          bgColor: "from-cyan-100 to-amber-100",
        },
        {
          sceneNumber: 3,
          voiceover: "Four, five, and six! Look at them dive underwater! Sploosh!",
          visualPrompt: "Cute ducklings tipping upside down with little orange feet wiggling, 3d pixar style",
          suggestedDurationSeconds: 8,
          emoji: "🌊",
          soundEffect: "Big splash",
          bgColor: "from-blue-100 to-teal-100",
        },
        {
          sceneNumber: 4,
          voiceover: "Yay! You counted all the ducks! Give a happy quack quack! Bye-bye!",
          visualPrompt: "All ducks waving under a rainbow with golden stars, 3d pixar style",
          suggestedDurationSeconds: 8,
          emoji: "🎉",
          soundEffect: "Celebration tune",
          bgColor: "from-pink-100 to-yellow-100",
        },
      ],
    },
  },
  {
    id: "vid-2",
    title: "What Does the Cow Say?",
    topic: "Animal sounds",
    status: "published",
    views: 91302,
    likes: 6480,
    emoji: "🐄",
    scheduledAt: dayOffset(-4),
    publishedAt: dayOffset(-4),
    youtubeVideoId: "xyz-cow-sounds",
    createdAt: dayOffset(-5),
    updatedAt: dayOffset(-4),
    script: {
      id: "s2",
      title: "What Does the Cow Say?",
      topic: "Animal sounds",
      ageGroup: "1-2 years",
      tone: "soft",
      visualStyle: "vibrant_2d",
      totalDurationSeconds: 30,
      suggestedTitle: "What Does The Cow Say? 🐮 Animal Sounds #Shorts",
      description: "Friendly baby cow teaches farm animal sounds!",
      hashtags: ["#Shorts", "#AnimalSounds", "#ToddlerFun"],
      emoji: "🐄",
      learningGoal: "Animal sounds & names",
      scenes: [
        {
          sceneNumber: 1,
          voiceover: "Who is hiding in the barn? Peek-a-boo! It's a sweet friendly cow!",
          visualPrompt: "Red barn with a peekaboo spotted cow smiling",
          suggestedDurationSeconds: 7,
          emoji: "🌾",
          bgColor: "from-amber-100 to-emerald-100",
        },
        {
          sceneNumber: 2,
          voiceover: "What does the cow say? MOO-MOO! Can you say Moo?",
          visualPrompt: "Baby calf chewing a sweet flower and mooing happily",
          suggestedDurationSeconds: 8,
          emoji: "🐮",
          soundEffect: "Mooo",
          bgColor: "from-red-100 to-yellow-100",
        },
        {
          sceneNumber: 3,
          voiceover: "Moo-moo, little friend! Clap your hands for the happy cow!",
          visualPrompt: "Cow dancing in a field of daisies with butterfly friends",
          suggestedDurationSeconds: 8,
          emoji: "🦋",
          bgColor: "from-emerald-100 to-sky-100",
        },
        {
          sceneNumber: 4,
          voiceover: "Great job! You said MOO! High five! Bye-bye, cow!",
          visualPrompt: "High-five star with farm friends waving",
          suggestedDurationSeconds: 7,
          emoji: "⭐",
          bgColor: "from-yellow-100 to-purple-100",
        },
      ],
    },
  },
  {
    id: "vid-3",
    title: "Letter B Bounce",
    topic: "Phonics",
    status: "published",
    views: 23877,
    likes: 1840,
    emoji: "🅱️",
    scheduledAt: dayOffset(-2),
    publishedAt: dayOffset(-2),
    youtubeVideoId: "abc-letter-b",
    createdAt: dayOffset(-3),
    updatedAt: dayOffset(-2),
    script: {
      id: "s3",
      title: "Letter B Bounce",
      topic: "Phonics",
      ageGroup: "2-3 years",
      tone: "sing",
      visualStyle: "3d_pixar",
      totalDurationSeconds: 32,
      suggestedTitle: "Letter B Phonics Bounce! 🅱️ Ball & Bear #Shorts",
      description: "Buh-buh-bounce with letter B!",
      hashtags: ["#Shorts", "#Phonics", "#Alphabet"],
      emoji: "🅱️",
      learningGoal: "Letter B sound",
      scenes: [
        {
          sceneNumber: 1,
          voiceover: "Big bright letter B! B says buh, buh, buh!",
          visualPrompt: "3D dancing letter B with cute sneakers",
          suggestedDurationSeconds: 8,
          emoji: "🅱️",
          bgColor: "from-blue-100 to-indigo-100",
        },
        {
          sceneNumber: 2,
          voiceover: "B is for BALL! Bounce bounce bounce high into the sky!",
          visualPrompt: "Colorful striped beach ball bouncing high",
          suggestedDurationSeconds: 8,
          emoji: "⚽",
          bgColor: "from-sky-100 to-yellow-100",
        },
        {
          sceneNumber: 3,
          voiceover: "B is for BEAR! Teddy bear loves sweet yellow bananas!",
          visualPrompt: "Fluffy teddy bear hugging a banana",
          suggestedDurationSeconds: 8,
          emoji: "🧸",
          bgColor: "from-amber-100 to-orange-100",
        },
        {
          sceneNumber: 4,
          voiceover: "Buh buh bounce! You did it! Super star!",
          visualPrompt: "Letter B, ball, and teddy bear in a victory hug",
          suggestedDurationSeconds: 8,
          emoji: "🎉",
          bgColor: "from-teal-100 to-pink-100",
        },
      ],
    },
  },
  {
    id: "vid-4",
    title: "Rainbow Colors Song",
    topic: "Colors",
    status: "scheduled",
    emoji: "🌈",
    scheduledAt: dayOffset(1, 10),
    createdAt: dayOffset(-1),
    updatedAt: dayOffset(-1),
    script: {
      id: "s4",
      title: "Rainbow Colors Song",
      topic: "Colors",
      ageGroup: "1-2 years",
      tone: "cheerful",
      visualStyle: "pastel_watercolor",
      totalDurationSeconds: 30,
      suggestedTitle: "Rainbow Colors for Toddlers 🌈 Red, Yellow, Blue #Shorts",
      description: "Discover bright colors in nature with ChinuTV!",
      hashtags: ["#Shorts", "#Colors", "#ToddlerSongs"],
      emoji: "🌈",
      learningGoal: "Color recognition",
      scenes: [
        {
          sceneNumber: 1,
          voiceover: "Look at the pretty rainbow! What colors can we see?",
          visualPrompt: "Pastel watercolor rainbow over rolling meadow",
          suggestedDurationSeconds: 7,
          emoji: "🌈",
          bgColor: "from-rose-100 to-teal-100",
        },
        {
          sceneNumber: 2,
          voiceover: "RED strawberry and YELLOW sun! Yummy and warm!",
          visualPrompt: "Smiling strawberry and sunny sunshine smiling together",
          suggestedDurationSeconds: 8,
          emoji: "🍓",
          bgColor: "from-red-100 to-yellow-100",
        },
        {
          sceneNumber: 3,
          voiceover: "BLUE like the sea and GREEN like the little frog! Ribbit!",
          visualPrompt: "Cute green frog jumping into gentle blue pond",
          suggestedDurationSeconds: 8,
          emoji: "🐸",
          bgColor: "from-emerald-100 to-blue-100",
        },
        {
          sceneNumber: 4,
          voiceover: "All the colors make a rainbow smile! Hooray for colors!",
          visualPrompt: "Happy children and animal friends holding rainbow ribbons",
          suggestedDurationSeconds: 7,
          emoji: "🎨",
          bgColor: "from-purple-100 to-pink-100",
        },
      ],
    },
  },
  {
    id: "vid-5",
    title: "Twinkle Little Star Remix",
    topic: "Nursery rhymes",
    status: "scheduled",
    emoji: "⭐",
    scheduledAt: dayOffset(3, 18),
    createdAt: dayOffset(-2),
    updatedAt: dayOffset(-1),
    script: {
      id: "s5",
      title: "Twinkle Little Star Remix",
      topic: "Nursery rhymes",
      ageGroup: "1-2 years",
      tone: "bedtime",
      visualStyle: "3d_pixar",
      totalDurationSeconds: 30,
      suggestedTitle: "Twinkle Twinkle Little Star ⭐ Soothing Lullaby #Shorts",
      description: "A calming nighttime lullaby for sleepy toddlers.",
      hashtags: ["#Shorts", "#TwinkleTwinkle", "#BedtimeLullaby"],
      emoji: "⭐",
      learningGoal: "Bedtime calming, musical cadence",
      scenes: [
        {
          sceneNumber: 1,
          voiceover: "Twinkle, twinkle, little star... how I wonder what you are!",
          visualPrompt: "Golden smiling star glowing gently in a dark navy sky with lavender clouds",
          suggestedDurationSeconds: 8,
          emoji: "⭐",
          bgColor: "from-slate-900 to-indigo-900",
        },
        {
          sceneNumber: 2,
          voiceover: "Up above the world so high... like a diamond in the sky!",
          visualPrompt: "Soft moon rocking in a hammock made of stardust",
          suggestedDurationSeconds: 8,
          emoji: "🌙",
          bgColor: "from-indigo-950 to-purple-900",
        },
        {
          sceneNumber: 3,
          voiceover: "Close your little eyes, sweet dreams, night night little one.",
          visualPrompt: "Sleepy baby teddy bear tucked under a star quilt",
          suggestedDurationSeconds: 8,
          emoji: "🧸",
          bgColor: "from-violet-950 to-slate-900",
        },
        {
          sceneNumber: 4,
          voiceover: "Sleep tight, morning sun will shine bright. Shhh... goodnight.",
          visualPrompt: "Stars whispering soft glowing sparkles over sleeping rooftops",
          suggestedDurationSeconds: 6,
          emoji: "💤",
          bgColor: "from-slate-900 to-indigo-950",
        },
      ],
    },
  },
  {
    id: "vid-6",
    title: "Shapes Around the House",
    topic: "Shapes",
    status: "processing",
    renderProgress: 68,
    emoji: "🔺",
    createdAt: dayOffset(0, 9),
    updatedAt: dayOffset(0, 9),
    script: {
      id: "s6",
      title: "Shapes Around the House",
      topic: "Shapes",
      ageGroup: "2-3 years",
      tone: "cheerful",
      visualStyle: "vibrant_2d",
      totalDurationSeconds: 28,
      suggestedTitle: "Circles, Squares & Triangles! 🔺 Shapes for Kids #Shorts",
      description: "Learn shapes with household objects!",
      hashtags: ["#Shorts", "#Shapes", "#ToddlerLearning"],
      emoji: "🔺",
      learningGoal: "Geometric shape identification",
      scenes: [
        {
          sceneNumber: 1,
          voiceover: "Look all around! Shapes are everywhere!",
          visualPrompt: "Cute colorful house with shape windows",
          suggestedDurationSeconds: 7,
          emoji: "🏠",
          bgColor: "from-amber-100 to-orange-100",
        },
        {
          sceneNumber: 2,
          voiceover: "A round clock! It's a circle! Round and round!",
          visualPrompt: "Smiling clock ticking round and round",
          suggestedDurationSeconds: 7,
          emoji: "⏰",
          bgColor: "from-yellow-100 to-emerald-100",
        },
        {
          sceneNumber: 3,
          voiceover: "A triangle slice of pizza! Yummy triangle!",
          visualPrompt: "Cute cartoon pizza slice with big eyes",
          suggestedDurationSeconds: 7,
          emoji: "🍕",
          bgColor: "from-red-100 to-amber-100",
        },
        {
          sceneNumber: 4,
          voiceover: "A square picture frame! You found all the shapes!",
          visualPrompt: "Family picture smiling in a purple square frame",
          suggestedDurationSeconds: 7,
          emoji: "🖼️",
          bgColor: "from-purple-100 to-blue-100",
        },
      ],
    },
  },
  {
    id: "vid-7",
    title: "Brush Your Teeth Song",
    topic: "Routines",
    status: "draft",
    emoji: "🪥",
    createdAt: dayOffset(0, 8),
    updatedAt: dayOffset(0, 8),
    script: {
      id: "s7",
      title: "Brush Your Teeth Song",
      topic: "Routines",
      ageGroup: "2-3 years",
      tone: "sing",
      visualStyle: "3d_pixar",
      totalDurationSeconds: 30,
      suggestedTitle: "Brush Your Teeth Song! 🪥 Healthy Toddler Habits #Shorts",
      description: "Make brushing teeth fun with this bouncy 30-second Short!",
      hashtags: ["#Shorts", "#BrushYourTeeth", "#ToddlerRoutines"],
      emoji: "🪥",
      learningGoal: "Daily dental hygiene habit",
      scenes: [
        {
          sceneNumber: 1,
          voiceover: "Time to brush! Grab your little toothbrush! Squeeze a tiny dot of paste!",
          visualPrompt: "Bright colorful bathroom with cute smiling toothbrush character",
          suggestedDurationSeconds: 7,
          emoji: "🪥",
          bgColor: "from-sky-100 to-cyan-100",
        },
        {
          sceneNumber: 2,
          voiceover: "Brush up and down! Brush round and round! Make bubbly white foam!",
          visualPrompt: "Happy baby crocodile brushing its sparkling white teeth",
          suggestedDurationSeconds: 8,
          emoji: "🐊",
          soundEffect: "Brush chug-chug sound",
          bgColor: "from-emerald-100 to-teal-100",
        },
        {
          sceneNumber: 3,
          voiceover: "Spit and rinse! Swish swish, spit! Sparkle sparkle clean!",
          visualPrompt: "Water cup swishing bubbles and sparkling tooth stars",
          suggestedDurationSeconds: 8,
          emoji: "✨",
          bgColor: "from-cyan-100 to-blue-200",
        },
        {
          sceneNumber: 4,
          voiceover: "Look at that sparkling big smile! High five, superstar!",
          visualPrompt: "Smiling baby animal showing off dazzling clean teeth with thumbs up",
          suggestedDurationSeconds: 7,
          emoji: "😁",
          bgColor: "from-yellow-100 to-amber-100",
        },
      ],
    },
  },
];

type Listener = () => void;
const listeners = new Set<Listener>();

function notify() {
  listeners.forEach((l) => l());
}

class VideoStore {
  private videos: StoredVideo[] = [];
  private isLoaded = false;

  constructor() {
    this.load();
    this.startProcessingSimulator();
  }

  private load() {
    if (typeof window === "undefined") {
      this.videos = initialSampleVideos;
      return;
    }

    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        this.videos = JSON.parse(stored);
      } else {
        this.videos = initialSampleVideos;
        this.persist();
      }
    } catch {
      this.videos = initialSampleVideos;
    }
    this.isLoaded = true;
  }

  private persist() {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.videos));
      } catch (err) {
        console.error("Failed to save to localStorage", err);
      }
    }
    notify();
  }

  // Simulates render progress for videos with status === "processing"
  private startProcessingSimulator() {
    if (typeof window === "undefined") return;

    setInterval(() => {
      let changed = false;
      this.videos = this.videos.map((v) => {
        if (v.status === "processing") {
          const current = v.renderProgress ?? 10;
          if (current >= 100) {
            changed = true;
            return {
              ...v,
              status: "scheduled",
              renderProgress: undefined,
              scheduledAt: v.scheduledAt || dayOffset(2, 10),
              updatedAt: new Date().toISOString(),
            };
          }
          changed = true;
          return {
            ...v,
            renderProgress: Math.min(100, current + 15),
            updatedAt: new Date().toISOString(),
          };
        }
        return v;
      });

      if (changed) {
        this.persist();
      }
    }, 4000);
  }

  public getAll(): StoredVideo[] {
    if (!this.isLoaded) this.load();
    return [...this.videos];
  }

  public getById(id: string): StoredVideo | undefined {
    return this.videos.find((v) => v.id === id);
  }

  public save(video: Omit<StoredVideo, "id" | "createdAt" | "updatedAt"> & { id?: string }): StoredVideo {
    const id = video.id || "vid-" + Math.random().toString(36).substring(2, 9);
    const now = new Date().toISOString();
    const existingIndex = this.videos.findIndex((v) => v.id === id);

    const saved: StoredVideo = {
      ...video,
      id,
      createdAt: existingIndex >= 0 ? this.videos[existingIndex]!.createdAt : now,
      updatedAt: now,
    };

    if (existingIndex >= 0) {
      this.videos[existingIndex] = saved;
    } else {
      this.videos.unshift(saved);
    }

    this.persist();
    return saved;
  }

  public update(id: string, updates: Partial<StoredVideo>): StoredVideo | undefined {
    const index = this.videos.findIndex((v) => v.id === id);
    if (index === -1) return undefined;

    this.videos[index] = {
      ...this.videos[index]!,
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    this.persist();
    return this.videos[index];
  }

  public delete(id: string): boolean {
    const initialLen = this.videos.length;
    this.videos = this.videos.filter((v) => v.id !== id);
    if (this.videos.length !== initialLen) {
      this.persist();
      return true;
    }
    return false;
  }

  public schedule(id: string, scheduledAt: string): StoredVideo | undefined {
    return this.update(id, {
      status: "scheduled",
      scheduledAt,
    });
  }

  public queueRender(id: string): StoredVideo | undefined {
    return this.update(id, {
      status: "processing",
      renderProgress: 5,
    });
  }

  public publish(id: string): StoredVideo | undefined {
    return this.update(id, {
      status: "published",
      publishedAt: new Date().toISOString(),
      views: Math.floor(Math.random() * 500) + 50,
      likes: Math.floor(Math.random() * 40) + 5,
      youtubeVideoId: "yt_" + Math.random().toString(36).substring(2, 9),
    });
  }

  // Triggered by Vercel Cron or UI test: checks all scheduled videos that are past due
  public checkAndAutoPublish(): { publishedCount: number; publishedVideos: StoredVideo[] } {
    const now = new Date();
    const due = this.videos.filter(
      (v) => v.status === "scheduled" && v.scheduledAt && new Date(v.scheduledAt) <= now,
    );

    const publishedVideos: StoredVideo[] = [];
    due.forEach((v) => {
      const p = this.publish(v.id);
      if (p) publishedVideos.push(p);
    });

    return {
      publishedCount: publishedVideos.length,
      publishedVideos,
    };
  }
}

export const videoStore = new VideoStore();

export function useVideoStore() {
  const [videos, setVideos] = useState<StoredVideo[]>(() => videoStore.getAll());

  useEffect(() => {
    const handler = () => {
      setVideos(videoStore.getAll());
    };
    listeners.add(handler);
    handler();
    return () => {
      listeners.delete(handler);
    };
  }, []);

  return {
    videos,
    getVideo: (id: string) => videoStore.getById(id),
    saveVideo: (v: Parameters<typeof videoStore.save>[0]) => videoStore.save(v),
    updateVideo: (id: string, u: Partial<StoredVideo>) => videoStore.update(id, u),
    deleteVideo: (id: string) => videoStore.delete(id),
    scheduleVideo: (id: string, at: string) => videoStore.schedule(id, at),
    queueRender: (id: string) => videoStore.queueRender(id),
    publishVideo: (id: string) => videoStore.publish(id),
    checkAndAutoPublish: () => videoStore.checkAndAutoPublish(),
  };
}
