"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { BookmarkIcon } from "./icons";
import { readBookmarkedSlugs, subscribeBookmarks } from "./bookmark-storage";

function getSnapshot(): number {
  return readBookmarkedSlugs().length;
}

function getServerSnapshot(): number {
  return 0;
}

export function BookmarkNavBadge({ label }: { label: string }) {
  const count = useSyncExternalStore(
    subscribeBookmarks,
    getSnapshot,
    getServerSnapshot
  );

  return (
    <Link
      href="/tersimpan"
      className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-card px-3 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
    >
      <BookmarkIcon className="h-3.5 w-3.5" filled={count > 0} />
      <span className="hidden sm:inline">{label}</span>
      {count > 0 && (
        <span className="inline-flex min-w-5 items-center justify-center rounded-sm bg-primary px-1 font-mono text-[10px] font-semibold text-primary-foreground tabular-nums">
          {count}
        </span>
      )}
    </Link>
  );
}
