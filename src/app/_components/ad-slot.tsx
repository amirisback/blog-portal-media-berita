import Link from "next/link";
import type { AdSlotConfig } from "@/data/types";
import { ArrowRightIcon } from "./icons";

interface AdSlotProps {
  slot: AdSlotConfig;
  badgeText: string;
  disclosureText: string;
}

export function AdSlot({ slot, badgeText, disclosureText }: AdSlotProps) {
  if (slot.variant === "leaderboard") {
    return (
      <aside
        aria-label={badgeText}
        data-ad-slot={slot.id}
        className="flex min-h-[124px] w-full flex-col justify-between gap-3 rounded-md border border-dashed border-border bg-secondary/70 px-5 py-4 sm:flex-row sm:items-center sm:px-6"
      >
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-sm border border-primary/30 bg-accent px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-accent-foreground uppercase">
              {badgeText}
            </span>
            <span className="font-mono text-[11px] text-muted-foreground">
              {slot.sponsorName}
            </span>
          </div>
          <p className="font-serif text-lg font-semibold leading-snug text-foreground">
            {slot.headline}
          </p>
          <p className="max-w-2xl text-xs leading-relaxed text-muted-foreground">
            {slot.description}
          </p>
        </div>
        <Link
          href={slot.ctaUrl}
          className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-md border border-foreground bg-foreground px-4 text-xs font-semibold text-background transition-opacity hover:opacity-90"
        >
          {slot.ctaLabel}
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </Link>
      </aside>
    );
  }

  if (slot.variant === "sidebar") {
    return (
      <aside
        aria-label={badgeText}
        data-ad-slot={slot.id}
        className="flex h-[256px] w-full flex-col justify-between rounded-md border border-dashed border-border bg-secondary/70 p-5"
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center rounded-sm border border-primary/30 bg-accent px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-accent-foreground uppercase">
              {badgeText}
            </span>
            <span className="font-mono text-[11px] text-muted-foreground">
              {slot.sponsorName}
            </span>
          </div>
          <h3 className="font-serif text-xl font-semibold leading-snug text-foreground">
            {slot.headline}
          </h3>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {slot.description}
          </p>
        </div>
        <div className="space-y-2 border-t border-border pt-3">
          <Link
            href={slot.ctaUrl}
            className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-md bg-primary px-4 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            {slot.ctaLabel}
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
          <p className="text-center text-[10px] leading-tight text-muted-foreground">
            {disclosureText}
          </p>
        </div>
      </aside>
    );
  }

  return (
    <aside
      aria-label={badgeText}
      data-ad-slot={slot.id}
      className="my-10 flex min-h-[144px] w-full flex-col justify-between gap-4 rounded-md border border-dashed border-primary/35 bg-accent/45 p-5 sm:flex-row sm:items-center sm:p-6"
    >
      <div className="min-w-0 space-y-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-sm bg-primary px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-primary-foreground uppercase">
            {badgeText}
          </span>
          <span className="font-mono text-[11px] font-medium text-muted-foreground">
            {slot.sponsorName}
          </span>
        </div>
        <p className="font-serif text-lg font-semibold leading-snug text-foreground">
          {slot.headline}
        </p>
        <p className="text-xs leading-relaxed text-muted-foreground">
          {slot.description}
        </p>
      </div>
      <Link
        href={slot.ctaUrl}
        className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-md border border-primary bg-card px-4 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
      >
        {slot.ctaLabel}
        <ArrowRightIcon className="h-3.5 w-3.5" />
      </Link>
    </aside>
  );
}
