import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import App from "./App";
import { DRAFT_STORAGE_KEY, STORAGE_KEY } from "./domain/storage";

describe("FunWork AI Hub", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("filters visible content from the command search", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByPlaceholderText("搜索案例、工具或问题..."), "PRD");

    expect(screen.getByText("AI PRD 生成助手")).toBeInTheDocument();
    expect(screen.queryByText("批量高光场景图生成")).not.toBeInTheDocument();
  });

  it("prevents viewer role from opening the publish composer", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: "浏览者" }));
    await user.click(screen.getByRole("button", { name: "发布内容" }));

    expect(screen.getByText("浏览者仅可浏览内容，切换为贡献者后可发布。")).toBeInTheDocument();
    expect(screen.queryByLabelText("标题")).not.toBeInTheDocument();
  });

  it("allows contributor to publish a local entry", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: "发布内容" }));
    await user.selectOptions(screen.getByLabelText("类型"), "内部工具");
    await user.type(screen.getByLabelText("标题"), "飞书会议纪要整理器");
    await user.selectOptions(screen.getByLabelText("分类"), "运营提效");
    await user.type(
      screen.getByLabelText("摘要"),
      "把会议纪要提炼成行动项和复盘材料。"
    );
    await user.click(screen.getByRole("button", { name: "预览发布" }));

    expect(screen.getByText("飞书会议纪要整理器")).toBeInTheDocument();

    const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
    expect(stored).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          title: "飞书会议纪要整理器",
          type: "内部工具",
          category: "运营提效"
        })
      ])
    );
  });

  it("category chips update the visible gallery", async () => {
    const user = userEvent.setup();
    render(<App />);

    const filters = screen.getByLabelText("内容分类筛选");
    await user.click(within(filters).getByRole("button", { name: "数据分析" }));

    expect(screen.getByText("评论质量打分控制台")).toBeInTheDocument();
    expect(screen.queryByText("AI PRD 生成助手")).not.toBeInTheDocument();
  });

  it("saves and restores the composer draft locally", async () => {
    const user = userEvent.setup();
    const view = render(<App />);

    await user.selectOptions(screen.getByLabelText("类型"), "内部工具");
    await user.type(screen.getByLabelText("标题"), "飞书会议纪要整理器");
    await user.selectOptions(screen.getByLabelText("分类"), "运营提效");
    await user.type(
      screen.getByLabelText("摘要"),
      "把会议纪要提炼成行动项和复盘材料。"
    );
    await user.click(screen.getByRole("button", { name: "保存草稿" }));

    expect(JSON.parse(window.localStorage.getItem(DRAFT_STORAGE_KEY) ?? "{}")).toEqual(
      expect.objectContaining({
        title: "飞书会议纪要整理器",
        category: "运营提效"
      })
    );

    view.unmount();
    render(<App />);

    expect(screen.getByLabelText("标题")).toHaveValue("飞书会议纪要整理器");
    expect(screen.getByLabelText("摘要")).toHaveValue(
      "把会议纪要提炼成行动项和复盘材料。"
    );
  });
});
