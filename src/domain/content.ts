export type ContentType = "实践案例" | "内部工具";
export type ContentTypeFilter = "全部" | ContentType;
export type Category =
  | "产品效率"
  | "运营提效"
  | "内容生成"
  | "数据分析"
  | "工作流自动化";
export type CategoryFilter = "全部" | Category;
export type Role = "浏览者" | "贡献者" | "管理员";

export interface ContentEntry {
  id: string;
  type: ContentType;
  title: string;
  category: Category;
  summary: string;
  tags: string[];
  owner: string;
  date: string;
  status: "已发布" | "本地发布" | "本地草稿";
}

export interface ContentDraft {
  type: ContentType;
  title: string;
  category: Category;
  summary: string;
}

export const emptyDraft: ContentDraft = {
  type: "实践案例",
  title: "",
  category: "产品效率",
  summary: ""
};

export interface ContentFilters {
  query: string;
  type: ContentTypeFilter;
  category: CategoryFilter;
}

export const typeFilters: ContentTypeFilter[] = ["全部", "实践案例", "内部工具"];

export const categoryFilters: CategoryFilter[] = [
  "全部",
  "产品效率",
  "运营提效",
  "内容生成",
  "数据分析",
  "工作流自动化"
];

export const seedEntries: ContentEntry[] = [
  {
    id: "highlight-scenes",
    type: "实践案例",
    title: "批量高光场景图生成",
    category: "内容生成",
    summary: "基于 ComfyUI 与自动化工作流，批量生成多风格场景图，提升设计输出效率。",
    tags: ["图像生成", "自动化", "提示词"],
    owner: "设计技术组",
    date: "2026-05-12",
    status: "已发布"
  },
  {
    id: "comment-quality",
    type: "内部工具",
    title: "评论质量打分控制台",
    category: "数据分析",
    summary: "从多维度评估评论质量，沉淀可复用的质量指标体系。",
    tags: ["质量评估", "评论分析", "控制台"],
    owner: "数据团队",
    date: "2026-05-10",
    status: "已发布"
  },
  {
    id: "prd-assistant",
    type: "内部工具",
    title: "AI PRD 生成助手",
    category: "产品效率",
    summary: "输入需求描述，自动生成结构化文档草案，支持编辑与导出。",
    tags: ["PRD", "产品", "文档生成"],
    owner: "产品效率组",
    date: "2026-05-08",
    status: "已发布"
  },
  {
    id: "prompt-calibration",
    type: "实践案例",
    title: "提示词质量校准流程",
    category: "工作流自动化",
    summary: "一套提示词评估与迭代闭环，帮助模型输出更稳定。",
    tags: ["Prompt", "评测", "流程优化"],
    owner: "算法组",
    date: "2026-05-07",
    status: "已发布"
  },
  {
    id: "review-insights",
    type: "实践案例",
    title: "用户反馈聚类与洞察",
    category: "运营提效",
    summary: "用 AI 快速聚类用户反馈，提炼共性问题与机会点。",
    tags: ["反馈", "聚类", "洞察"],
    owner: "用户研究组",
    date: "2026-05-05",
    status: "已发布"
  }
];

export function canPublish(role: Role) {
  return role === "贡献者" || role === "管理员";
}

export function filterContent(entries: ContentEntry[], filters: ContentFilters) {
  const normalizedQuery = filters.query.trim().toLowerCase();

  return entries.filter((entry) => {
    const matchesType = filters.type === "全部" || entry.type === filters.type;
    const matchesCategory =
      filters.category === "全部" || entry.category === filters.category;
    const haystack = [
      entry.title,
      entry.summary,
      entry.type,
      entry.category,
      entry.owner,
      ...entry.tags
    ]
      .join(" ")
      .toLowerCase();
    const matchesQuery = normalizedQuery.length === 0 || haystack.includes(normalizedQuery);

    return matchesType && matchesCategory && matchesQuery;
  });
}
