// In-browser Speech & Audio preview manager for Toddler Narrator voiceovers

export interface SpeechPlayerOptions {
  pitch?: number;
  rate?: number;
  voiceName?: string;
  onStart?: () => void;
  onEnd?: () => void;
  onWord?: (word: string, charIndex: number) => void;
}

class ToddlerSpeechEngine {
  private synth: SpeechSynthesis | null = null;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private isSpeakingState = false;

  constructor() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      this.synth = window.speechSynthesis;
    }
  }

  public getAvailableVoices(): SpeechSynthesisVoice[] {
    if (!this.synth) return [];
    return this.synth.getVoices();
  }

  public getRecommendedVoices(): { id: string; name: string; lang: string }[] {
    const all = this.getAvailableVoices();
    if (!all.length) {
      return [
        { id: "default_soft", name: "Soft Narrator (English)", lang: "en-US" },
        { id: "default_cheerful", name: "Cheerful Teacher (English)", lang: "en-US" },
        { id: "default_melody", name: "Sing-Song Storyteller", lang: "en-US" },
      ];
    }
    return all
      .filter((v) => v.lang.startsWith("en"))
      .map((v) => ({ id: v.voiceURI, name: v.name, lang: v.lang }));
  }

  public speak(text: string, options: SpeechPlayerOptions = {}): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!this.synth) {
        // Fallback for environments without Web Speech API
        console.warn("SpeechSynthesis not available in this environment");
        options.onStart?.();
        setTimeout(() => {
          options.onEnd?.();
          resolve();
        }, Math.max(1000, text.length * 60));
        return;
      }

      this.stop();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.pitch = options.pitch ?? 1.15; // slightly higher pitch for cheerful kids tone
      utterance.rate = options.rate ?? 0.88; // gentle, clear pacing for toddlers

      const voices = this.synth.getVoices();
      if (options.voiceName) {
        const found = voices.find((v) => v.voiceURI === options.voiceName || v.name === options.voiceName);
        if (found) utterance.voice = found;
      } else {
        // Choose best natural sounding English female or cheerful voice
        const preferred = voices.find(
          (v) =>
            v.lang.startsWith("en") &&
            (v.name.includes("Samantha") ||
              v.name.includes("Karen") ||
              v.name.includes("Victoria") ||
              v.name.includes("Zira") ||
              v.name.includes("Google US English") ||
              v.name.includes("Natural")),
        );
        if (preferred) utterance.voice = preferred;
      }

      utterance.onstart = () => {
        this.isSpeakingState = true;
        options.onStart?.();
      };

      utterance.onend = () => {
        this.isSpeakingState = false;
        options.onEnd?.();
        resolve();
      };

      utterance.onerror = (e) => {
        this.isSpeakingState = false;
        options.onEnd?.();
        // Don't reject on cancel/interrupted
        if (e.error !== "canceled" && e.error !== "interrupted") {
          console.warn("Speech error:", e.error);
        }
        resolve();
      };

      utterance.onboundary = (e) => {
        if (e.name === "word") {
          const word = text.substring(e.charIndex, e.charIndex + (e.charLength || 5));
          options.onWord?.(word, e.charIndex);
        }
      };

      this.currentUtterance = utterance;
      this.synth.speak(utterance);
    });
  }

  public stop() {
    if (this.synth) {
      this.synth.cancel();
      this.isSpeakingState = false;
      this.currentUtterance = null;
    }
  }

  public pause() {
    if (this.synth && this.isSpeakingState) {
      this.synth.pause();
    }
  }

  public resume() {
    if (this.synth) {
      this.synth.resume();
    }
  }

  public isSpeaking(): boolean {
    return this.synth ? this.synth.speaking : this.isSpeakingState;
  }
}

export const speechEngine = new ToddlerSpeechEngine();

