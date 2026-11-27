// High-quality Kid-friendly Audio Engine:
// 1. Natural preschool speech synthesizer with voice selection
// 2. Real-time procedural nursery background music (Web Audio API - 0 external asset dependency)
// 3. Cheerful toddler cartoon sound effects (splashes, boings, chimes, applause, giggles)

export type KidsVoiceProfile = "daisy" | "sunny" | "cartoon_pip" | "lullaby" | "chinu_hindi";

export interface VoiceProfileConfig {
  id: KidsVoiceProfile;
  name: string;
  tag: string;
  pitch: number;
  rate: number;
  lang: string;
  preferredVoiceNames: string[];
  emoji: string;
}

export const KIDS_VOICES: Record<KidsVoiceProfile, VoiceProfileConfig> = {
  daisy: {
    id: "daisy",
    name: "Miss Daisy",
    tag: "Preschool Teacher",
    pitch: 1.25,
    rate: 0.88,
    lang: "en",
    preferredVoiceNames: ["Google US English", "Samantha", "Victoria", "Karen", "Zira", "Natural"],
    emoji: "🌸",
  },
  sunny: {
    id: "sunny",
    name: "Sunny Sam",
    tag: "Bouncy & Cheerful",
    pitch: 1.38,
    rate: 0.95,
    lang: "en",
    preferredVoiceNames: ["Google UK English Female", "Samantha", "Victoria", "Zira"],
    emoji: "☀️",
  },
  cartoon_pip: {
    id: "cartoon_pip",
    name: "Little Pip",
    tag: "Cartoon Mascot",
    pitch: 1.5,
    rate: 0.92,
    lang: "en",
    preferredVoiceNames: ["Google UK English Female", "Samantha", "Victoria"],
    emoji: "🐣",
  },
  lullaby: {
    id: "lullaby",
    name: "Mama Lullaby",
    tag: "Calm & Bedtime",
    pitch: 1.05,
    rate: 0.78,
    lang: "en",
    preferredVoiceNames: ["Samantha", "Victoria", "Karen", "Google US English"],
    emoji: "🌙",
  },
  chinu_hindi: {
    id: "chinu_hindi",
    name: "Chinu Didi",
    tag: "Bilingual / Hindi Kahani",
    pitch: 1.3,
    rate: 0.9,
    lang: "hi",
    preferredVoiceNames: ["Google हिन्दी", "Lekha", "Kalpana", "Hemant", "Google UK English Female", "Samantha"],
    emoji: "🇮🇳",
  },
};

class ToddlerAudioStudio {
  private audioCtx: AudioContext | null = null;
  private bgmInterval: any = null;
  private isBgmPlaying = false;
  private bgmGain: GainNode | null = null;
  private masterGain: GainNode | null = null;
  private activeUtterance: SpeechSynthesisUtterance | null = null;
  private synth: SpeechSynthesis | null = null;
  private voicesLoaded = false;
  private availableVoices: SpeechSynthesisVoice[] = [];

  constructor() {
    if (typeof window !== "undefined") {
      if ("speechSynthesis" in window) {
        this.synth = window.speechSynthesis;
        const loadVoices = () => {
          this.availableVoices = this.synth?.getVoices() ?? [];
          this.voicesLoaded = this.availableVoices.length > 0;
        };
        loadVoices();
        if (this.synth.onvoiceschanged !== undefined) {
          this.synth.onvoiceschanged = loadVoices;
        }
      }
    }
  }

  private initAudio() {
    if (typeof window === "undefined") return;
    if (!this.audioCtx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        this.audioCtx = new AudioContextClass();
        this.masterGain = this.audioCtx.createGain();
        this.masterGain.gain.value = 0.8;
        this.masterGain.connect(this.audioCtx.destination);

        this.bgmGain = this.audioCtx.createGain();
        this.bgmGain.gain.value = 0.18; // soft background music
        this.bgmGain.connect(this.masterGain);
      }
    }
    if (this.audioCtx && this.audioCtx.state === "suspended") {
      this.audioCtx.resume();
    }
  }

  // Play cute cartoon procedural sound effects
  public playSoundEffect(type: "splash" | "boing" | "sparkle" | "cheer" | "honk" | "pop") {
    try {
      this.initAudio();
      if (!this.audioCtx || !this.masterGain) return;
      const ctx = this.audioCtx;
      const now = ctx.currentTime;

      if (type === "pop" || type === "splash") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(type === "splash" ? 320 : 600, now);
        osc.frequency.exponentialRampToValueAtTime(type === "splash" ? 120 : 180, now + 0.18);
        gain.gain.setValueAtTime(0.4, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 0.22);
      } else if (type === "boing") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(580, now + 0.15);
        osc.frequency.exponentialRampToValueAtTime(340, now + 0.35);
        gain.gain.setValueAtTime(0.35, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 0.42);
      } else if (type === "sparkle" || type === "cheer") {
        // Play a high happy major arpeggio (C6, E6, G6, C7)
        const notes = [1046.5, 1318.5, 1567.98, 2093.0];
        notes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, now + idx * 0.07);
          gain.gain.setValueAtTime(0.2, now + idx * 0.07);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.25);
          osc.connect(gain);
          gain.connect(this.masterGain!);
          osc.start(now + idx * 0.07);
          osc.stop(now + idx * 0.07 + 0.3);
        });
      } else if (type === "honk") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.setValueAtTime(360, now + 0.1);
        gain.gain.setValueAtTime(0.25, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 0.28);
      }
    } catch {
      // AudioContext might be blocked until user gesture
    }
  }

  // Cheerful, looping preschool background music synthesized in real-time
  public startBackgroundMusic(theme: "cheerful" | "bedtime" | "beach" = "cheerful") {
    if (this.isBgmPlaying) return;
    this.initAudio();
    if (!this.audioCtx || !this.bgmGain) return;

    this.isBgmPlaying = true;
    const ctx = this.audioCtx;

    // Cheerful pentatonic music box notes (C major pentatonic: C, D, E, G, A)
    const cheerfulNotes = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
    const lullabyNotes = [261.63, 329.63, 392.0, 523.25, 659.25];
    const notes = theme === "bedtime" ? lullabyNotes : cheerfulNotes;

    let step = 0;
    const tempoMs = theme === "bedtime" ? 600 : 380;

    const melodySeq = [0, 2, 4, 2, 5, 4, 2, 1, 0, 4, 3, 2, 0, 2, 4, 5];

    this.bgmInterval = setInterval(() => {
      if (!this.isBgmPlaying || !this.audioCtx) return;
      const noteIdx = melodySeq[step % melodySeq.length] ?? 0;
      const freq = notes[noteIdx % notes.length] ?? 440;

      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        // Music box / marimba bell timbre
        osc.type = theme === "bedtime" ? "sine" : "triangle";
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        const duration = theme === "bedtime" ? 0.7 : 0.35;
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

        osc.connect(gain);
        gain.connect(this.bgmGain!);

        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + duration + 0.05);
      } catch {
        // ignore audio glitches
      }

      step++;
    }, tempoMs);
  }

  public stopBackgroundMusic() {
    this.isBgmPlaying = false;
    if (this.bgmInterval) {
      clearInterval(this.bgmInterval);
      this.bgmInterval = null;
    }
  }

  // Kid-Friendly Narrator Speech with word sync
  public speakKidsNarration(
    text: string,
    profileKey: KidsVoiceProfile = "sunny",
    callbacks: {
      onStart?: () => void;
      onEnd?: () => void;
      onWord?: (word: string) => void;
    } = {},
  ): Promise<void> {
    return new Promise((resolve) => {
      if (!this.synth) {
        callbacks.onStart?.();
        setTimeout(() => {
          callbacks.onEnd?.();
          resolve();
        }, Math.max(1000, text.length * 60));
        return;
      }

      this.stopNarration();

      // Slightly duck background music while speaking
      if (this.bgmGain && this.audioCtx) {
        this.bgmGain.gain.setValueAtTime(0.08, this.audioCtx.currentTime);
      }

      const profile = KIDS_VOICES[profileKey] || KIDS_VOICES.sunny;
      const utterance = new SpeechSynthesisUtterance(text);

      utterance.pitch = profile.pitch;
      utterance.rate = profile.rate;

      // Select voice:
      const voices = this.availableVoices.length ? this.availableVoices : this.synth.getVoices();
      let bestVoice: SpeechSynthesisVoice | undefined;

      // 1. Try finding preferred names
      for (const pref of profile.preferredVoiceNames) {
        bestVoice = voices.find((v) => v.name.includes(pref) || v.voiceURI.includes(pref));
        if (bestVoice) break;
      }

      // 2. If hindi profile, find any hi-IN voice
      if (!bestVoice && profile.lang === "hi") {
        bestVoice = voices.find((v) => v.lang.startsWith("hi"));
      }

      // 3. Fallback to any natural/female English voice
      if (!bestVoice) {
        bestVoice = voices.find(
          (v) =>
            v.lang.startsWith("en") &&
            (v.name.includes("Female") ||
              v.name.includes("Samantha") ||
              v.name.includes("Victoria") ||
              v.name.includes("Zira") ||
              v.name.includes("Google")),
        );
      }

      if (bestVoice) {
        utterance.voice = bestVoice;
      }

      utterance.onstart = () => {
        callbacks.onStart?.();
      };

      utterance.onend = () => {
        if (this.bgmGain && this.audioCtx) {
          this.bgmGain.gain.setValueAtTime(0.18, this.audioCtx.currentTime);
        }
        callbacks.onEnd?.();
        resolve();
      };

      utterance.onerror = () => {
        if (this.bgmGain && this.audioCtx) {
          this.bgmGain.gain.setValueAtTime(0.18, this.audioCtx.currentTime);
        }
        callbacks.onEnd?.();
        resolve();
      };

      utterance.onboundary = (e) => {
        if (e.name === "word") {
          const w = text.substring(e.charIndex, e.charIndex + (e.charLength || 5)).trim();
          if (w) callbacks.onWord?.(w);
        }
      };

      this.activeUtterance = utterance;
      this.synth.speak(utterance);
    });
  }

  public stopNarration() {
    if (this.synth) {
      this.synth.cancel();
      this.activeUtterance = null;
    }
    if (this.bgmGain && this.audioCtx) {
      this.bgmGain.gain.setValueAtTime(0.18, this.audioCtx.currentTime);
    }
  }

  public stopAll() {
    this.stopNarration();
    this.stopBackgroundMusic();
  }
}

export const toddlerAudio = new ToddlerAudioStudio();

