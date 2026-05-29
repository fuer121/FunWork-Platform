import { useMemo, useState, type CSSProperties } from "react";
import {
  ArrowRight,
  BookmarkSimple,
  ChartBar,
  FileText,
  MagnifyingGlass,
  PaperPlaneTilt,
  PenNib,
  ShieldCheck,
  Sparkle,
  StackSimple,
  Star,
  X
} from "@phosphor-icons/react";
import {
  canPublish,
  categoryFilters,
  emptyDraft,
  filterContent,
  seedEntries,
  type Category,
  type CategoryFilter,
  type ContentDraft,
  type ContentEntry,
  type ContentType,
  type ContentTypeFilter,
  type Role,
  typeFilters
} from "./domain/content";
import {
  clearSavedDraft,
  loadPublishedEntries,
  loadSavedDraft,
  saveDraft,
  savePublishedEntries
} from "./domain/storage";

const navItems = ["首页", "实践案例", "工具库", "我的发布", "权限预览"];
const roles: Role[] = ["浏览者", "贡献者", "管理员"];

function formatToday() {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  })
    .format(new Date())
    .replaceAll("/", "-");
}

function createLocalEntry(draft: ContentDraft): ContentEntry {
  return {
    id: `local-${Date.now()}`,
    type: draft.type,
    title: draft.title.trim(),
    category: draft.category,
    summary: draft.summary.trim(),
    tags: [draft.category, draft.type],
    owner: "本地贡献者",
    date: formatToday(),
    status: "本地发布"
  };
}

export default function App() {
  const [role, setRole] = useState<Role>("贡献者");
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<ContentTypeFilter>("全部");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("全部");
  const [composerOpen, setComposerOpen] = useState(true);
  const [permissionMessage, setPermissionMessage] = useState("");
  const [draft, setDraft] = useState<ContentDraft>(() => loadSavedDraft());
  const [draftSaved, setDraftSaved] = useState(false);
  const [publishedEntries, setPublishedEntries] = useState<ContentEntry[]>(() =>
    loadPublishedEntries()
  );

  const allEntries = useMemo(
    () => [...publishedEntries, ...seedEntries],
    [publishedEntries]
  );

  const filteredEntries = useMemo(
    () =>
      filterContent(allEntries, {
        query,
        type: typeFilter,
        category: categoryFilter
      }),
    [allEntries, categoryFilter, query, typeFilter]
  );

  const featuredEntry = filteredEntries[0];
  const weeklyPicks = filteredEntries.slice(1, 4);
  const galleryEntries = filteredEntries.slice(1, 7);

  function handlePublishRequest() {
    if (!canPublish(role)) {
      setComposerOpen(false);
      setPermissionMessage("浏览者仅可浏览内容，切换为贡献者后可发布。");
      return;
    }

    setPermissionMessage("");
    setComposerOpen(true);
  }

  function handleRoleChange(nextRole: Role) {
    setRole(nextRole);
    if (!canPublish(nextRole)) {
      setComposerOpen(false);
    }
    setPermissionMessage("");
  }

  function handlePublish() {
    if (!draft.title.trim() || !draft.summary.trim()) {
      return;
    }

    const nextEntry = createLocalEntry(draft);
    const nextEntries = [nextEntry, ...publishedEntries];
    setPublishedEntries(nextEntries);
    savePublishedEntries(nextEntries);
    clearSavedDraft();
    setDraft(emptyDraft);
    setDraftSaved(false);
    setComposerOpen(false);
    setTypeFilter("全部");
    setCategoryFilter("全部");
    setQuery("");
  }

  function updateDraft(patch: Partial<ContentDraft>) {
    setDraft((current) => ({ ...current, ...patch }));
    setDraftSaved(false);
  }

  function handleSaveDraft() {
    saveDraft(draft);
    setDraftSaved(true);
  }

  return (
    <div className="app">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="/" aria-label="FunWork AI Hub 首页">
          <span className="brand-mark">F</span>
          <span>FunWork AI Hub</span>
        </a>
        <nav className="main-nav" aria-label="主导航">
          {navItems.map((item) => (
            <a className={item === "首页" ? "nav-active" : ""} href="/" key={item}>
              {item}
            </a>
          ))}
        </nav>
        <div className="top-actions">
          <div className="role-switcher" aria-label="角色切换">
            {roles.map((item) => (
              <button
                className={item === role ? "active" : ""}
                key={item}
                onClick={() => handleRoleChange(item)}
                type="button"
              >
                {item}
              </button>
            ))}
          </div>
          <button className="publish-button" onClick={handlePublishRequest} type="button">
            <PaperPlaneTilt size={18} weight="fill" />
            发布内容
          </button>
        </div>
      </header>

      <main className="workspace">
        <section className="hero">
          <div className="hero-copy">
            <h1>AI Coding 实践与工具门户</h1>
            <p>发现可复用案例，启动内部工具，沉淀团队经验</p>
            <label className="command-search">
              <MagnifyingGlass size={24} />
              <input
                aria-label="搜索内容"
                onChange={(event) => setQuery(event.target.value)}
                placeholder="搜索案例、工具或问题..."
                type="search"
                value={query}
              />
              <span className="typing-cursor" aria-hidden="true" />
              <span className="key-hint">⌘ K</span>
            </label>
            {permissionMessage ? (
              <p className="permission-note" role="status">
                {permissionMessage}
              </p>
            ) : null}
          </div>
          <div className="glass-illustration" aria-hidden="true">
            <span className="sheet sheet-a" />
            <span className="sheet sheet-b" />
            <span className="sheet sheet-c" />
          </div>
        </section>

        <section className="content-grid" aria-label="内容门户">
          {featuredEntry ? (
            <article className="featured-card reveal-card">
              <div className="card-kicker">{featuredEntry.type}</div>
              <h2>{featuredEntry.title}</h2>
              <p>{featuredEntry.summary}</p>
              <div className="featured-meta">
                <span>{featuredEntry.owner}</span>
                <span>{featuredEntry.date}</span>
                <span>{featuredEntry.category}</span>
              </div>
              <div className="feature-art" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <button className="round-link" type="button" aria-label={`查看${featuredEntry.title}`}>
                <ArrowRight size={22} />
              </button>
            </article>
          ) : (
            <section className="empty-state">
              <h2>没有找到匹配内容</h2>
              <p>换个关键词或清空筛选，再继续探索团队沉淀。</p>
            </section>
          )}

          <aside className="weekly-rail glass-panel" aria-label="本周精选">
            <div className="section-heading">
              <h2>本周精选</h2>
              <button type="button">查看全部</button>
            </div>
            <div className="weekly-list">
              {weeklyPicks.map((entry, index) => (
                <article className="weekly-item" key={entry.id}>
                  <span className="weekly-icon">
                    {index === 0 ? <Star size={22} /> : <FileText size={22} />}
                  </span>
                  <div>
                    <h3>{entry.title}</h3>
                    <p>{entry.summary}</p>
                    <span>
                      {entry.owner} · {entry.date}
                    </span>
                  </div>
                  <BookmarkSimple size={20} />
                </article>
              ))}
            </div>
          </aside>
        </section>

        <section className="filters-section">
          <div className="chip-row" aria-label="内容类型筛选">
            {typeFilters.map((item) => (
              <button
                className={item === typeFilter ? "chip active" : "chip"}
                key={item}
                onClick={() => setTypeFilter(item)}
                type="button"
              >
                {item}
              </button>
            ))}
          </div>
          <div className="chip-row category-row" aria-label="内容分类筛选">
            {categoryFilters.slice(1).map((item) => (
              <button
                className={item === categoryFilter ? "chip active" : "chip"}
                key={item}
                onClick={() => setCategoryFilter(item)}
                type="button"
              >
                {categoryIcon(item)}
                {item}
              </button>
            ))}
          </div>
        </section>

        <section className="tool-gallery" aria-label="工具与案例列表">
          {galleryEntries.map((entry, index) => (
            <article
              className="gallery-card reveal-card"
              key={entry.id}
              style={{ "--i": index } as CSSProperties}
            >
              <div className="gallery-art" aria-hidden="true">
                {categoryIcon(entry.category)}
              </div>
              <div>
                <span className="card-kicker">{entry.type}</span>
                <h3>{entry.title}</h3>
                <p>{entry.summary}</p>
              </div>
              <footer>
                <span>{entry.owner}</span>
                <span>{entry.date}</span>
                <BookmarkSimple size={18} />
              </footer>
            </article>
          ))}
        </section>
      </main>

      {composerOpen ? (
        <aside className="composer open" aria-label="发布内容面板">
        <button
          aria-label="关闭发布面板"
          className="composer-close"
          onClick={() => setComposerOpen(false)}
          type="button"
        >
          <X size={18} />
        </button>
        <div className="draft-status">
          <span />
          {draftSaved ? "本地草稿 · 已保存" : "本地草稿"}
        </div>
        <h2>发布新内容</h2>
        <div className="field-group">
          <label htmlFor="draft-type">类型</label>
          <select
            id="draft-type"
            onChange={(event) => updateDraft({ type: event.target.value as ContentType })}
            value={draft.type}
          >
            <option value="实践案例">实践案例</option>
            <option value="内部工具">内部工具</option>
          </select>
        </div>
        <div className="field-group">
          <label htmlFor="draft-title">标题</label>
          <input
            id="draft-title"
            onChange={(event) => updateDraft({ title: event.target.value })}
            placeholder="请输入一个清晰的标题"
            value={draft.title}
          />
        </div>
        <div className="field-group">
          <label htmlFor="draft-category">分类</label>
          <select
            id="draft-category"
            onChange={(event) => updateDraft({ category: event.target.value as Category })}
            value={draft.category}
          >
            {categoryFilters.slice(1).map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div className="field-group">
          <label htmlFor="draft-summary">摘要</label>
          <textarea
            id="draft-summary"
            onChange={(event) => updateDraft({ summary: event.target.value })}
            placeholder="简要描述内容解决的问题、方案与价值..."
            value={draft.summary}
          />
          <small>{draft.summary.length} / 300</small>
        </div>
        <div className="composer-actions">
          <button className="secondary-action" onClick={handleSaveDraft} type="button">
            保存草稿
          </button>
          <button className="primary-action" onClick={handlePublish} type="button">
            预览发布
          </button>
        </div>
        </aside>
      ) : null}
    </div>
  );
}

function categoryIcon(category: CategoryFilter) {
  if (category === "产品效率") {
    return <PenNib size={18} />;
  }
  if (category === "运营提效") {
    return <Sparkle size={18} />;
  }
  if (category === "内容生成") {
    return <StackSimple size={18} />;
  }
  if (category === "数据分析") {
    return <ChartBar size={18} />;
  }
  if (category === "工作流自动化") {
    return <ShieldCheck size={18} />;
  }
  return <FileText size={18} />;
}
