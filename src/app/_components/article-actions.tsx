"use client";

import { useState, useSyncExternalStore } from "react";
import { BookmarkIcon, CheckIcon, LinkCopyIcon, ShareIcon } from "./icons";
import {
  readBookmarkedSlugs,
  subscribeBookmarks,
  toggleBookmarkedSlug,
} from "./bookmark-storage";

interface ArticleActionsProps {
  slug: string;
  title: string;
  shareUrl: string;
  copy: {
    bookmarkSave: string;
    bookmarkSaved: string;
    shareLabel: string;
    copyLink: string;
    copied: string;
  };
}

function getServerBookmarkState(): boolean {
  return false;
}

export function ArticleActions({
  slug,
  title,
  shareUrl,
  copy,
}: ArticleActionsProps) {
  const [copied, setCopied] = useState(false);

  const isSaved = useSyncExternalStore(
    subscribeBookmarks,
    () => readBookmarkedSlugs().includes(slug),
    getServerBookmarkState
  );

  function handleBookmark() {
    toggleBookmarkedSlug(slug);
  }

  async function handleCopyLink() {
    const resolvedUrl =
      typeof window !== "undefined" ? window.location.href : shareUrl;
    try {
      await navigator.clipboard.writeText(resolvedUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: prompt copy unavailable
      setCopied(false);
    }
  }

  async function handleNativeShare() {
    const resolvedUrl =
      typeof window !== "undefined" ? window.location.href : shareUrl;
    if (
      typeof navigator !== "undefined" &&
      typeof navigator.share === "function"
    ) {
      try {
        await navigator.share({ title, url: resolvedUrl });
        return;
      } catch {
        // User cancelled or share failed; fall back to copy
      }
    }
    await handleCopyLink();
  }

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title);

  return (
    <div className="flex flex-wrap items-center gap-2 border-y border-border py-3.5">
      <button
        type="button"
        onClick={handleBookmark}
        aria-pressed={isSaved}
        className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-md border px-3 text-xs font-semibold transition-colors ${
          isSaved
            ? "border-primary bg-primary text-primary-foreground"
            : "border-border bg-card text-foreground hover:border-primary hover:text-primary"
        }`}
      >
        <BookmarkIcon className="h-3.5 w-3.5" filled={isSaved} />
        {isSaved ? copy.bookmarkSaved : copy.bookmarkSave}
      </button>

      <button
        type="button"
        onClick={handleCopyLink}
        className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-md border border-border bg-card px-3 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
      >
        {copied ? (
          <>
            <CheckIcon className="h-3.5 w-3.5 text-primary" />
            <span>{copy.copied}</span>
          </>
        ) : (
          <>
            <LinkCopyIcon className="h-3.5 w-3.5" />
            <span>{copy.copyLink}</span>
          </>
        )}
      </button>

      <button
        type="button"
        onClick={handleNativeShare}
        className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-md border border-border bg-card px-3 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary sm:hidden"
      >
        <ShareIcon className="h-3.5 w-3.5" />
        {copy.shareLabel}
      </button>

      <div className="ml-auto hidden items-center gap-2 sm:flex">
        <span className="font-mono text-[11px] text-muted-foreground uppercase">
          {copy.shareLabel}:
        </span>
        <a
          href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-8 items-center rounded-md border border-border bg-card px-2.5 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
        >
          WhatsApp
        </a>
        <a
          href={`https://x.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-8 items-center rounded-md border border-border bg-card px-2.5 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
        >
          X
        </a>
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-8 items-center rounded-md border border-border bg-card px-2.5 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
        >
          LinkedIn
        </a>
      </div>
    </div>
  );
}
