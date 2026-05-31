import { emptyDraft, type ContentDraft, type ContentEntry } from "./content";

export const STORAGE_KEY = "funwork-ai-hub:published-entries";
export const DRAFT_STORAGE_KEY = "funwork-ai-hub:composer-draft";

export function loadPublishedEntries(): ContentEntry[] {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ContentEntry[]) : [];
  } catch {
    return [];
  }
}

export function savePublishedEntries(entries: ContentEntry[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

export function loadSavedDraft(): ContentDraft {
  const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
  if (!raw) {
    return emptyDraft;
  }

  try {
    const parsed = JSON.parse(raw);
    return {
      ...emptyDraft,
      ...(parsed as Partial<ContentDraft>)
    };
  } catch {
    return emptyDraft;
  }
}

export function saveDraft(draft: ContentDraft) {
  window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
}

export function clearSavedDraft() {
  window.localStorage.removeItem(DRAFT_STORAGE_KEY);
}
