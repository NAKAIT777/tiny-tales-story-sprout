export type VideoStatus = "draft" | "processing" | "scheduled" | "published";

export interface Video {
  id: string;
  title: string;
  topic: string;
  status: VideoStatus;
  scheduledAt?: string; // ISO date
  views?: number;
  emoji: string;
}

const today = new Date();
const day = (offset: number) => {
  const d = new Date(today);
  d.setDate(d.getDate() + offset);
  d.setHours(10, 0, 0, 0);
  return d.toISOString();
};

export const sampleVideos: Video[] = [
  { id: "v1", title: "Counting Ducks 1 to 10", topic: "Counting", status: "published", views: 48210, emoji: "🦆", scheduledAt: day(-6) },
  { id: "v2", title: "What Does the Cow Say?", topic: "Animal sounds", status: "published", views: 91302, emoji: "🐄", scheduledAt: day(-4) },
  { id: "v3", title: "Letter B Bounce", topic: "Phonics", status: "published", views: 23877, emoji: "🅱️", scheduledAt: day(-2) },
  { id: "v4", title: "Rainbow Colors Song", topic: "Colors", status: "scheduled", emoji: "🌈", scheduledAt: day(1) },
  { id: "v5", title: "Twinkle Little Star Remix", topic: "Nursery rhymes", status: "scheduled", emoji: "⭐", scheduledAt: day(3) },
  { id: "v6", title: "Shapes Around the House", topic: "Shapes", status: "processing", emoji: "🔺" },
  { id: "v7", title: "Jungle Animal Parade", topic: "Animal sounds", status: "processing", emoji: "🐘" },
  { id: "v8", title: "Brush Your Teeth Song", topic: "Routines", status: "draft", emoji: "🪥" },
  { id: "v9", title: "Letter M Munch", topic: "Phonics", status: "draft", emoji: "🍎" },
];

export const viewTrend = Array.from({ length: 30 }, (_, i) => {
  const d = new Date(today);
  d.setDate(d.getDate() - (29 - i));
  return {
    date: d.toLocaleDateString("en", { month: "short", day: "numeric" }),
    views: Math.round(6000 + i * 280 + Math.sin(i / 2) * 1800),
    subs: Math.round(40 + i * 3 + Math.cos(i / 3) * 12),
  };
});

export const channelMetrics = {
  today: 14820,
  yesterday: 13105,
  last7: 92340,
  last30: 351200,
  total: 4821900,
  subscribers: 38420,
  subGrowth30: 2140,
  avgViewsPerVideo: 21460,
};

export const topicPerformance = [
  { topic: "Animal sounds", shorts: 92000, long: 41000 },
  { topic: "Counting", shorts: 68000, long: 35000 },
  { topic: "Phonics", shorts: 51000, long: 29000 },
  { topic: "Colors", shorts: 47000, long: 22000 },
  { topic: "Rhymes", shorts: 73000, long: 52000 },
];

export const toddlerTopics = ["Phonics", "Nursery rhymes", "Counting 1 to 10", "Animal sounds", "Colors", "Shapes", "Routines"];

export function draftScript(topic: string, idea: string) {
  const subject = idea.trim() || topic;
  return {
    title: `${subject} — Fun Toddler Short!`,
    lines: [
      `Hello, little friends! Today we're learning about ${subject.toLowerCase()}!`,
      `Look! Can you see it? Let's say it together.`,
      `Great job! Let's try one more time — nice and slow.`,
      `Yay! You did it! Clap your hands with me!`,
      `See you next time, friends. Bye-bye!`,
    ],
    visuals: [
      `Bright pastel background, smiling sun, soft rounded shapes`,
      `Big friendly cartoon illustration of ${subject.toLowerCase()}`,
      `Close-up with bouncing letters and sparkles`,
      `Confetti and happy animals clapping`,
      `Waving cartoon narrator under a rainbow`,
    ],
  };
}
