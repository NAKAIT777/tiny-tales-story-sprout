import { describe, expect, it } from "vitest";
import {
  generateToddlerScript,
  toddlerTopicList,
  visualStyleOptions,
  toneProfiles,
  trendingConceptsList,
} from "@/lib/toddler-ai";

describe("Toddler AI Generator Engine", () => {
  it("provides comprehensive toddler curriculum topics including Beach & Ocean", () => {
    expect(toddlerTopicList.length).toBeGreaterThanOrEqual(10);
    const topics = toddlerTopicList.map((t) => t.topic);
    expect(topics).toContain("Beach & Ocean Stories");
    expect(topics).toContain("Cute Moral Tales & Kahani");
    expect(topics).toContain("Vehicles & Rescue Heroes");
    expect(topics).toContain("Animal sounds");
    expect(topics).toContain("Counting 1 to 10");
  });

  it("generates a Beach Story for Kids matching ChinuTV reference format with bilingual title", () => {
    const script = generateToddlerScript({
      topic: "Beach & Ocean Stories",
      customIdea: "Baby sea turtle",
      language: "bilingual",
      ageGroup: "2-3 years",
      tone: "cheerful",
      visualStyle: "3d_pixar",
      sceneCount: 4,
    });

    expect(script.topic).toBe("Beach & Ocean Stories");
    expect(script.suggestedTitle).toContain("Beach Story");
    expect(script.suggestedTitle).toContain("बच्चों के लिए कहानी");
    expect(script.hashtags).toContain("#BeachStory");
    expect(script.scenes.length).toBe(4);
    expect(script.scenes[0]!.visualPrompt).toContain("9:16");
    expect(script.scenes[0]!.voiceover).toBeTruthy();
  });

  it("provides trending concepts list with hooks and badges", () => {
    expect(trendingConceptsList.length).toBeGreaterThanOrEqual(5);
    const beach = trendingConceptsList.find((c) => c.topic === "Beach & Ocean Stories");
    expect(beach).toBeDefined();
    expect(beach?.hookLine).toBeTruthy();
    expect(beach?.whyItTrends).toBeTruthy();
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
