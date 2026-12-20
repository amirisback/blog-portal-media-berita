export const BOOKMARKS_STORAGE_KEY = "jurnal-nusantara:bookmarks";
export const BOOKMARKS_CHANGE_EVENT = "jurnal-nusantara:bookmarks-change";

export function readBookmarkedSlugs(): string[] {
  if (typeof window === "undefined") {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(BOOKMARKS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === "string");
  } catch {
    return [];
  }
}

export function writeBookmarkedSlugs(slugs: string[]): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    const unique = Array.from(new Set(slugs));
    window.localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(unique));
    window.dispatchEvent(new Event(BOOKMARKS_CHANGE_EVENT));
  } catch {
    // Ignore storage quota or private mode errors gracefully
  }
}

export function toggleBookmarkedSlug(slug: string): boolean {
  const current = readBookmarkedSlugs();
  const exists = current.includes(slug);
  if (exists) {
    writeBookmarkedSlugs(current.filter((item) => item !== slug));
    return false;
  }
  writeBookmarkedSlugs([slug, ...current]);
  return true;
}

export function subscribeBookmarks(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => undefined;
  }
  const handler = (): void => {
    callback();
  };
  window.addEventListener("storage", handler);
  window.addEventListener(BOOKMARKS_CHANGE_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(BOOKMARKS_CHANGE_EVENT, handler);
  };
}
