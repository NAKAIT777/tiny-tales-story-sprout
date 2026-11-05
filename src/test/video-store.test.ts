import { describe, expect, it } from "vitest";
import { videoStore } from "@/lib/video-store";
import { generateToddlerScript } from "@/lib/toddler-ai";

describe("Video Store & Auto-Publishing Pipeline", () => {
  it("initializes with sample toddler videos across all pipeline stages", () => {
    const all = videoStore.getAll();
    expect(all.length).toBeGreaterThan(0);

    const statuses = all.map((v) => v.status);
    expect(statuses).toContain("published");
    expect(statuses).toContain("scheduled");
    expect(statuses).toContain("draft");
  });

  it("saves a new toddler draft video", () => {
    const script = generateToddlerScript({ topic: "Colors", sceneCount: 3 });
    const saved = videoStore.save({
      title: "Test Rainbow Colors",
      topic: "Colors",
      status: "draft",
      emoji: "🌈",
      script,
    });

    expect(saved.id).toBeDefined();
    expect(saved.title).toBe("Test Rainbow Colors");
    expect(videoStore.getById(saved.id)?.status).toBe("draft");
  });

  it("schedules a video for automated publishing", () => {
    const script = generateToddlerScript({ topic: "Phonics", sceneCount: 4 });
    const saved = videoStore.save({
      title: "Test Letter Phonics",
      topic: "Phonics",
      status: "draft",
      emoji: "🔤",
      script,
    });

    const targetDate = new Date("2026-12-01T10:00:00Z").toISOString();
    const scheduled = videoStore.schedule(saved.id, targetDate);

    expect(scheduled?.status).toBe("scheduled");
    expect(scheduled?.scheduledAt).toBe(targetDate);
  });

  it("auto-publishes past due scheduled videos", () => {
    const script = generateToddlerScript({ topic: "Shapes", sceneCount: 3 });
    const pastDate = new Date(Date.now() - 3600000).toISOString(); // 1 hour ago

    const saved = videoStore.save({
      title: "Past Due Shapes Short",
      topic: "Shapes",
      status: "scheduled",
      scheduledAt: pastDate,
      emoji: "🔺",
      script,
    });

    const result = videoStore.checkAndAutoPublish();
    expect(result.publishedCount).toBeGreaterThanOrEqual(1);

    const updated = videoStore.getById(saved.id);
    expect(updated?.status).toBe("published");
    expect(updated?.youtubeVideoId).toBeDefined();
  });
});

