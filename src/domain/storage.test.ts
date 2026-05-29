import { beforeEach, describe, expect, it } from "vitest";
import type { ContentDraft, ContentEntry } from "./content";
import {
  clearSavedDraft,
  DRAFT_STORAGE_KEY,
  loadSavedDraft,
  loadPublishedEntries,
  saveDraft,
  savePublishedEntries,
  STORAGE_KEY
} from "./storage";

const localEntry: ContentEntry = {
  id: "local-001",
  type: "实践案例",
  title: "运营复盘提效台",
  category: "运营提效",
  summary: "把复盘材料整理成可复用的 AI 工作流。",
  tags: ["复盘"],
  owner: "本地贡献者",
  date: "2026-05-29",
  status: "本地发布"
};

describe("published entry storage", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("loads saved published entries from localStorage", () => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([localEntry]));

    expect(loadPublishedEntries()).toEqual([localEntry]);
  });

  it("saves published entries to localStorage", () => {
    savePublishedEntries([localEntry]);

    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]")).toEqual([
      localEntry
    ]);
  });

  it("falls back to an empty list when storage contains invalid JSON", () => {
    window.localStorage.setItem(STORAGE_KEY, "{bad-json");

    expect(loadPublishedEntries()).toEqual([]);
  });
});

const draft: ContentDraft = {
  type: "内部工具",
  title: "飞书会议纪要整理器",
  category: "运营提效",
  summary: "把会议纪要提炼成行动项和复盘材料。"
};

describe("composer draft storage", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("saves and loads the local composer draft", () => {
    saveDraft(draft);

    expect(JSON.parse(window.localStorage.getItem(DRAFT_STORAGE_KEY) ?? "{}")).toEqual(
      draft
    );
    expect(loadSavedDraft()).toEqual(draft);
  });

  it("clears the saved composer draft", () => {
    saveDraft(draft);
    clearSavedDraft();

    expect(window.localStorage.getItem(DRAFT_STORAGE_KEY)).toBeNull();
  });
});
