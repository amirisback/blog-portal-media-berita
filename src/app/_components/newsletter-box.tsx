"use client";

import { useState, type FormEvent } from "react";
import { CheckIcon } from "./icons";

export interface NewsletterCopy {
  eyebrow: string;
  title: string;
  description: string;
  placeholder: string;
  submit: string;
  invalidEmail: string;
  successMessage: string;
  privacyNote: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function NewsletterBox({
  copy,
  compact = false,
}: {
  copy: NewsletterCopy;
  compact?: boolean;
}) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = email.trim();
    if (!EMAIL_PATTERN.test(trimmed)) {
      setError(copy.invalidEmail);
      setSubscribedEmail(null);
      return;
    }
    setError(null);
    setSubscribedEmail(trimmed);
    setEmail("");
  }

  return (
    <section
      aria-labelledby="newsletter-heading"
      className={`rounded-md border border-rule bg-card ${compact ? "p-5" : "p-6 sm:p-8"}`}
    >
      <div
        className={
          compact
            ? "space-y-4"
            : "grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-center"
        }
      >
        <div className="space-y-2">
          <p className="font-mono text-[11px] font-semibold tracking-widest text-primary uppercase">
            {copy.eyebrow}
          </p>
          <h2
            id="newsletter-heading"
            className={`font-serif font-semibold leading-tight text-foreground ${compact ? "text-xl" : "text-2xl sm:text-3xl"}`}
          >
            {copy.title}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {copy.description}
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-2.5">
          <div
            className={`flex gap-2 ${compact ? "flex-col" : "flex-col sm:flex-row"}`}
          >
            <label
              htmlFor={compact ? "newsletter-email-side" : "newsletter-email"}
              className="sr-only"
            >
              {copy.placeholder}
            </label>
            <input
              id={compact ? "newsletter-email-side" : "newsletter-email"}
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError(null);
              }}
              placeholder={copy.placeholder}
              autoComplete="email"
              className="h-11 flex-1 rounded-md border border-input bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              {copy.submit}
            </button>
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-destructive">
              {error}
            </p>
          )}

          {subscribedEmail && (
            <p
              role="status"
              className="flex items-start gap-1.5 text-xs font-medium text-foreground"
            >
              <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
              <span>
                {copy.successMessage.replace("{email}", subscribedEmail)}
              </span>
            </p>
          )}

          <p className="text-[11px] text-muted-foreground">
            {copy.privacyNote}
          </p>
        </form>
      </div>
    </section>
  );
}
