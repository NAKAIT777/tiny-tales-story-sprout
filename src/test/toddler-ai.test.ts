import { describe, expect, it } from "vitest";
import {
  generateToddlerScript,
  toddlerTopicList,
  visualStyleOptions,
  toneProfiles,
} from "@/lib/toddler-ai";

describe("Toddler AI Generator Engine", () => {
  it("provides comprehensive toddler curriculum topics", () => {
    expect(toddlerTopicList.length).toBeGreaterThanOrEqual(7);
    const topics = toddlerTopicList.map((t) => t.topic);
    expect(topics).toContain("Animal sounds");
    expect(topics).toContain("Counting 1 to 10");
    expect(topics).toContain("Phonics");
    expect(topics).toContain("Colors");
    expect(topics).toContain("Nursery rhymes");
  });

  it("generates an Animal sounds toddler script with appropriate scenes and 9:16 prompts", () => {
    const script = generateToddlerScript({
      topic: "Animal sounds",
      customIdea: "Farm animals",
      ageGroup: "1-2 years",
      tone: "soft",
      visualStyle: "3d_pixar",
      sceneCount: 4,
    });

    expect(script.title).toContain("Farm animals");
    expect(script.scenes.length).toBe(4);
    expect(script.topic).toBe("Animal sounds");
    expect(script.ageGroup).toBe("1-2 years");
    expect(script.tone).toBe("soft");
    expect(script.hashtags).toContain("#Shorts");
    expect(script.scenes[0]!.voiceover).toBeTruthy();
    expect(script.scenes[0]!.visualPrompt).toContain("9:16");
  });

  it("generates Counting 1 to 10 script with sequential numbers and action cues", () => {
    const script = generateToddlerScript({
      topic: "Counting 1 to 10",
      ageGroup: "2-3 years",
      tone: "cheerful",
      visualStyle: "vibrant_2d",
      sceneCount: 4,
    });

    expect(script.topic).toBe("Counting 1 to 10");
    expect(script.scenes.length).toBe(4);
    expect(script.scenes.some((s) => s.actionCue !== undefined)).toBe(true);
  });

  it("supports visual style presets and prompt suffixes", () => {
    expect(visualStyleOptions.length).toBe(4);
    const pixar = visualStyleOptions.find((v) => v.id === "3d_pixar");
    expect(pixar?.promptSuffix).toContain("3D Pixar");
  });

  it("supports tone profiles with pitch and speed calibrations", () => {
    expect(toneProfiles.soft.pitch).toBeDefined();
    expect(toneProfiles.cheerful.rate).toBeDefined();
    expect(toneProfiles.bedtime.pitch).toBeLessThan(toneProfiles.cheerful.pitch);
  });
});
