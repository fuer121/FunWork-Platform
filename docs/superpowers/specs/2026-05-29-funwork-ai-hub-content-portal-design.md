# FunWork AI Hub Content Portal Design

Date: 2026-05-29

## Goal

Build the first MVP of an internal AI sharing website for product and operations staff. The first version prioritizes a content portal: users can browse AI coding practice cases, browse internal tools, search, filter by type/category, and publish new entries locally.

## Confirmed Scope

- Content portal first.
- Local frontend publishing: submitted entries appear immediately and persist in browser localStorage.
- Simulated permissions only: a role switcher for `浏览者`, `贡献者`, and `管理员`; `贡献者` is the default selected role.
- No real Feishu login, backend, database, approval workflow, or multi-user collaboration in this MVP.

## Visual Baseline

Use the approved GPT Image 2 concept:

- Local path: `docs/superpowers/specs/assets/funwork-ai-hub-blue-air-concept.png`
- Direction: translucent light-blue design system with clear, breathable components.
- Palette: airy sky blue, mist blue, glacier blue, white, and cool slate text.
- Material: frosted acrylic / soft glass panels, 1px blue-tinted borders, very soft tinted shadows, subtle refraction lines.
- Layout: asymmetric editorial portal, not an admin dashboard.
- Typography: premium modern sans feel; strong but not oversized headline; readable Chinese labels.
- Avoid: hard dark panels, neon blue, purple glow, KPI dashboard patterns, heavy tables, centered hero, equal three-card feature rows, emojis.

## Required UI

Top navigation:

- Brand: `FunWork AI Hub`
- Nav items: `首页`, `实践案例`, `工具库`, `我的发布`, `权限预览`
- Role switcher: `浏览者 / 贡献者 / 管理员`
- Primary CTA: `发布内容`

Hero and search:

- Headline: `AI Coding 实践与工具门户`
- Subline: `发现可复用案例，启动内部工具，沉淀团队经验`
- Large command-search input with placeholder `搜索案例、工具或问题...`
- Keyboard hint and focused cursor treatment.

Content:

- Featured case: `批量高光场景图生成`
- Weekly picks: `评论质量打分控制台`, `AI PRD 生成助手`, `提示词质量校准流程`
- Tool gallery with varied card widths and the same internal tool entries.
- Filters:
  - Type chips: `全部`, `实践案例`, `内部工具`
  - Category chips: `产品效率`, `运营提效`, `内容生成`, `数据分析`, `工作流自动化`

Publishing:

- Light-blue translucent composer sheet.
- Fields: `类型`, `标题`, `分类`, `摘要`
- Status: `本地草稿`
- `贡献者` and `管理员` can publish.
- `浏览者` can browse/search/filter but cannot publish; the UI should explain this inline.

## Interactions

- Search filters cases/tools by title, summary, tags, category, or type.
- Type and category chips update the visible content.
- Role switcher updates available actions.
- Publishing a valid entry adds it to the content list and stores it in localStorage.
- Composer supports save draft and publish.
- Micro-interactions:
  - Search focus expands or brightens.
  - Cards lift softly on hover.
  - Publish button has tactile press feedback.
  - Composer sheet slides in/out.
  - Content cards reveal with a staggered transform/opacity animation.

## Implementation Shape

- Use React + Vite + TypeScript.
- Keep state local with React state plus localStorage helpers.
- Keep data fixtures separate from UI components.
- Use reusable components for navigation, chips, cards, tool entries, role switcher, and composer.
- Use icons from an installed icon package only after dependency verification.
- Do not build a backend, auth integration, or Feishu binding in this phase.

## Testing And Verification

Automated checks should cover:

- Search returns matching practice cases and tools.
- Type/category filters combine correctly.
- Viewer role cannot publish.
- Contributor role can publish a valid entry.
- Published entries persist through localStorage reload logic.

Manual/browser verification should cover:

- Desktop rendering matches the approved blue airy concept closely.
- Mobile layout collapses without horizontal overflow.
- Composer open/close, draft save, and publish path work.
- Role switching visibly changes permissions.
- Search and filters update visible content.

Success commands:

- `npm run test`
- `npm run lint`
- `npm run build`
- Run the Vite dev server and verify the page in a browser.

## Out Of Scope

- Real Feishu authentication or user directory binding.
- Server-side persistence.
- Real approval workflow.
- Comments, reactions, likes, analytics, notifications, or file upload.
- Admin audit logs or system settings.
