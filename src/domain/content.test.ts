import { describe, expect, it } from "vitest";
import {
  canPublish,
  filterContent,
  seedEntries,
  type ContentEntry,
  type Role
} from "./content";

describe("filterContent", () => {
  it("matches search text across title, summary, tags, category, and type", () => {
    const result = filterContent(seedEntries, {
      query: "PRD",
      type: "全部",
      category: "全部"
    });

    expect(result.map((entry) => entry.title)).toEqual(["AI PRD 生成助手"]);
  });

  it("combines type and category filters", () => {
    const result = filterContent(seedEntries, {
      query: "",
      type: "实践案例",
      category: "内容生成"
    });

    expect(result.every((entry) => entry.type === "实践案例")).toBe(true);
    expect(result.every((entry) => entry.category === "内容生成")).toBe(true);
    expect(result.map((entry) => entry.title)).toContain("批量高光场景图生成");
  });

  it("keeps newly published entries searchable", () => {
    const newEntry: ContentEntry = {
      id: "local-test",
      type: "内部工具",
      title: "运营复盘提效台",
      category: "运营提效",
      summary: "把复盘材料整理成可复用的 AI 工作流。",
      tags: ["复盘", "运营"],
      owner: "运营实验室",
      date: "2026-05-29",
      status: "本地发布"
    };

    const result = filterContent([...seedEntries, newEntry], {
      query: "复盘",
      type: "全部",
      category: "全部"
    });

    expect(result.map((entry) => entry.id)).toContain("local-test");
  });
});

describe("canPublish", () => {
  it.each<Role>(["贡献者", "管理员"])("%s can publish", (role) => {
    expect(canPublish(role)).toBe(true);
  });

  it("viewer cannot publish", () => {
    expect(canPublish("浏览者")).toBe(false);
  });
});
