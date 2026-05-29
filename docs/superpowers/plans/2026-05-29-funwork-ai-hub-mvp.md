# FunWork AI Hub MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the approved FunWork AI Hub MVP as a React + Vite + TypeScript app with local browsing, search, filtering, simulated roles, and localStorage publishing.

**Architecture:** Use focused domain helpers for content filtering, permission checks, and localStorage persistence. Keep the UI as small React components composed by `App.tsx`, with the approved blue airy visual system in CSS. Avoid backend/auth scope.

**Tech Stack:** React, Vite, TypeScript, Vitest, Testing Library, CSS modules/global CSS, Phosphor icons if installed.

---

### File Structure

- Create: `package.json` - scripts and dependencies.
- Create: `index.html`, `vite.config.ts`, `tsconfig*.json` - Vite TypeScript setup.
- Create: `src/domain/content.ts` - content types, seed data, filter logic, role permissions.
- Create: `src/domain/storage.ts` - localStorage load/save helpers.
- Create: `src/domain/content.test.ts` - TDD coverage for filter and permission behavior.
- Create: `src/domain/storage.test.ts` - TDD coverage for persistence behavior.
- Create: `src/App.tsx` - app composition and local state.
- Create: `src/App.test.tsx` - user-flow tests for browse, role restriction, and publishing.
- Create: `src/main.tsx`, `src/setupTests.ts`, `src/vite-env.d.ts`, `src/styles.css`.

### Task 1: Scaffold App Shell

**Files:**
- Create: `package.json`
- Create: `index.html`
- Create: `vite.config.ts`
- Create: `tsconfig.json`
- Create: `tsconfig.app.json`
- Create: `tsconfig.node.json`
- Create: `src/main.tsx`
- Create: `src/App.tsx`
- Create: `src/styles.css`
- Create: `src/setupTests.ts`
- Create: `src/vite-env.d.ts`

- [x] **Step 1: Create Vite React TypeScript scaffold**

Create the Vite app setup with scripts:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint .",
    "test": "vitest run",
    "preview": "vite preview"
  }
}
```

- [x] **Step 2: Install dependencies**

Run: `npm install`

Expected: dependencies install and `package-lock.json` is created.

- [x] **Step 3: Verify baseline**

Run: `npm run build`

Expected: build passes with the minimal shell.

### Task 2: Domain Logic With TDD

**Files:**
- Create: `src/domain/content.test.ts`
- Create: `src/domain/content.ts`
- Create: `src/domain/storage.test.ts`
- Create: `src/domain/storage.ts`

- [x] **Step 1: Write failing content tests**

Tests must prove search, combined filters, and role permissions.

Run: `npm run test -- src/domain/content.test.ts`

Expected before implementation: fail because `content.ts` does not exist.

- [x] **Step 2: Implement content domain**

Add types, seed content, `filterContent`, and `canPublish`.

- [x] **Step 3: Verify content tests pass**

Run: `npm run test -- src/domain/content.test.ts`

Expected: pass.

- [x] **Step 4: Write failing storage tests**

Tests must prove published entries load from localStorage and invalid JSON falls back safely.

Run: `npm run test -- src/domain/storage.test.ts`

Expected before implementation: fail because `storage.ts` does not exist.

- [x] **Step 5: Implement storage helpers**

Add `loadPublishedEntries` and `savePublishedEntries`.

- [x] **Step 6: Verify storage tests pass**

Run: `npm run test -- src/domain/storage.test.ts`

Expected: pass.

### Task 3: UI Behavior With TDD

**Files:**
- Create: `src/App.test.tsx`
- Modify: `src/App.tsx`

- [x] **Step 1: Write failing app tests**

Tests must prove search filters visible cards, viewer cannot publish, contributor can publish, and published entry appears.

Run: `npm run test -- src/App.test.tsx`

Expected before implementation: fail because UI controls are not implemented.

- [x] **Step 2: Implement app behavior**

Build navigation, role switcher, search, filter chips, content cards, tool gallery, and composer state.

- [x] **Step 3: Verify app tests pass**

Run: `npm run test -- src/App.test.tsx`

Expected: pass.

### Task 4: Blue Airy Visual Implementation

**Files:**
- Modify: `src/styles.css`
- Modify: `src/App.tsx`

- [x] **Step 1: Implement approved visual system**

Match `docs/superpowers/specs/assets/funwork-ai-hub-blue-air-concept.png`: light-blue glass surfaces, airy spacing, asymmetric grid, hover lift, focus treatment, slide-in composer, and responsive collapse.

- [x] **Step 2: Verify full checks**

Run:

```bash
npm run test
npm run lint
npm run build
```

Expected: all pass.

### Task 5: Browser Verification

**Files:**
- No code files unless visual fixes are needed.

- [x] **Step 1: Run dev server**

Run: `npm run dev -- --host 0.0.0.0`

Expected: Vite serves the app.

- [x] **Step 2: Browser QA**

Verify:

- Desktop first viewport matches the approved concept direction.
- Mobile viewport has no horizontal overflow.
- Search and category chips update content.
- `浏览者` cannot publish and sees inline permission explanation.
- `贡献者` can publish a valid entry.
- Published entry persists after reload.

- [x] **Step 3: Capture screenshot and compare**

### Final Verification

- `npm run test` - 3 files, 16 tests passed.
- `npm run lint` - passed.
- `npm run build` - passed.
- Inline Playwright browser workflow - passed for search, category filtering, viewer guard, draft save, contributor publish, draft clear, reload persistence, mobile overflow, and screenshots.
- Desktop screenshot refreshed at `docs/superpowers/specs/assets/funwork-ai-hub-implementation.png`.
- Mobile screenshot refreshed at `docs/superpowers/specs/assets/funwork-ai-hub-mobile.png`.

Save a browser screenshot under `docs/superpowers/specs/assets/funwork-ai-hub-implementation.png` and inspect it alongside the approved concept with `view_image`.
