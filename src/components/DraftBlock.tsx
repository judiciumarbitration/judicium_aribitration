"use client";

import { useState } from "react";

/**
 * The sendable draft on a format page — W7-04.
 *
 * Rendered as plain pre-formatted text rather than a styled document, because
 * the thing a reader came for is text they can take. A `<pre>` copies cleanly
 * into Word, Google Docs and email; a prettified HTML mock-up does not.
 *
 * The copy control is the point of the page. Search Console shows format
 * queries are the only shape on this site that earns clicks, and the reason is
 * that Google cannot satisfy them on the results page — it can define CIRP,
 * but it cannot hand anyone a notice. Giving the text and making it one tap to
 * take is what the query was asking for.
 *
 * `navigator.clipboard` needs a secure context and is absent in a few
 * browsers, so the fallback selects the text instead and says so. Failing
 * silently on the one control the page exists for would be worse than a
 * slightly worse experience.
 */
export default function DraftBlock({
  draft,
  documentType,
}: {
  draft: string;
  documentType: string;
}) {
  const [state, setState] = useState<"idle" | "copied" | "selected" | "failed">(
    "idle"
  );

  async function copy() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(draft);
        setState("copied");
      } else {
        const el = document.getElementById("draft-text");
        if (el) {
          const range = document.createRange();
          range.selectNodeContents(el);
          const sel = window.getSelection();
          sel?.removeAllRanges();
          sel?.addRange(range);
          setState("selected");
        } else {
          setState("failed");
        }
      }
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 4000);
  }

  const label =
    state === "copied"
      ? "Copied"
      : state === "selected"
        ? "Selected — press Ctrl+C"
        : state === "failed"
          ? "Select the text below to copy"
          : "Copy the draft";

  return (
    <div className="rounded-2xl border border-gold-primary/25 bg-bg-alt-dark overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b border-gold-primary/15">
        <div>
          <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-secondary/70">
            {documentType}
          </span>
          <span className="block text-sm font-semibold text-white mt-0.5">
            Ready to adapt and send
          </span>
        </div>
        <button
          type="button"
          onClick={copy}
          aria-live="polite"
          className="shrink-0 rounded-lg border border-gold-primary/40 bg-gold-primary/10 px-4 py-2 text-sm font-semibold text-gold-primary hover:bg-gold-primary/20 hover:border-gold-primary/70 transition-colors"
        >
          {label}
        </button>
      </div>

      <div className="px-5 sm:px-6 py-4 border-b border-gold-primary/15 bg-gold-primary/[0.03]">
        <p className="text-xs sm:text-sm text-foreground/70 leading-relaxed">
          Everything in <span className="text-gold-primary">[SQUARE BRACKETS]</span>{" "}
          must be replaced before this is sent. They are written that way so
          that anything left unfilled is obvious — a notice that goes out with a
          stray placeholder can be corrected, one that goes out with the wrong
          amount or the wrong date usually cannot. Paragraphs marked{" "}
          <span className="text-gold-primary">[WHERE APPLICABLE]</span> are
          included only if the facts support them; delete the rest.
        </p>
      </div>

      <div className="overflow-x-auto">
        <pre
          id="draft-text"
          className="px-5 sm:px-6 py-6 text-[12.5px] sm:text-[13px] leading-relaxed text-foreground/85 whitespace-pre font-mono selection:bg-gold-primary/30"
        >
          {draft}
        </pre>
      </div>
    </div>
  );
}
