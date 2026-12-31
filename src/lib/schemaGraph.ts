/**
 * Shared JSON-LD fragments for page-level nodes.
 *
 * Two problems this solves, both measured across the built site in the Week 3
 * baseline (`2.0/week3/00-BASELINE.md`):
 *
 *  1. **223 of 268 pages named no author.** Legal content is YMYL. Google's
 *     quality guidance asks who produced a page and what qualifies them, and
 *     an answer engine deciding whether to quote a page is answering the same
 *     question. A page with no declared author is a page with no claim to
 *     expertise beyond its own prose.
 *
 *  2. **225 pages carried no date at all.** A generative engine ranking two
 *     equally relevant sources on a statutory deadline will prefer the one it
 *     can date.
 *
 * Attribution is to the **firm**, not to an individual advocate. That is the
 * client's standing instruction and it is also accurate: these are the
 * practice's work product, not signed articles.
 */

const BASE_URL = "https://www.judiciumarbitration.com";

/** The firm as an entity reference — resolves to the node in the root layout. */
export const FIRM_REF = {
  "@type": "Organization",
  "@id": `${BASE_URL}/#organization`,
  name: "Judicium Arbitration",
} as const;

/**
 * When each layer was actually written, taken from the implementation records
 * in `2.0/`, not from the build clock.
 *
 * `dateModified` deliberately defaults to `datePublished`. Re-stamping 268
 * pages with today's date because the markup changed would be a false
 * freshness signal — Google names that as a thing not to do, and it would
 * destroy the one honest signal this field carries. A date moves only when
 * the words on the page move.
 */
export const LAYER_PUBLISHED = {
  phase1: "2026-08-14",
  week1: "2026-11-19",
  week2: "2026-11-24",
  week2b: "2026-11-28",
  week4: "2026-12-09",
  week5: "2026-12-18",
  week6: "2026-12-31",
} as const;

export type LayerKey = keyof typeof LAYER_PUBLISHED;

interface ProvenanceOptions {
  /** Which build the page came from. */
  layer: LayerKey;
  /** Only pass this when the page's content genuinely changed later. */
  modified?: string;
  /** The on-page node this page is primarily about, e.g. `${pageUrl}#service`. */
  about?: string | Record<string, unknown>;
  /** Other entities the page substantively discusses. */
  mentions?: Array<Record<string, unknown>>;
}

/**
 * Authorship, publisher, dates and subject for a WebPage-ish node.
 *
 * Spread into the node after `isPartOf`:
 *
 * ```ts
 * isPartOf: { "@type": "WebSite", "@id": `${BASE_URL}/#website` },
 * ...pageProvenance({ layer: "week2", about: `${pageUrl}#service` }),
 * ```
 */
export function pageProvenance({
  layer,
  modified,
  about,
  mentions,
}: ProvenanceOptions) {
  const published = LAYER_PUBLISHED[layer];
  return {
    author: FIRM_REF,
    publisher: { "@id": `${BASE_URL}/#organization` },
    datePublished: published,
    dateModified: modified ?? published,
    ...(about
      ? { about: typeof about === "string" ? { "@id": about } : about }
      : {}),
    ...(mentions && mentions.length ? { mentions } : {}),
  };
}

/** A practice area as a referenceable entity, for `mentions`. */
export const practiceRef = (slug: string, name: string) => ({
  "@type": "Service",
  "@id": `${BASE_URL}/practice-areas/${slug}#service`,
  name,
  url: `${BASE_URL}/practice-areas/${slug}`,
});

/** A city the firm actually has an office in, for `mentions` / `contentLocation`. */
export const placeRef = (citySlug: string, city: string) => ({
  "@type": "Place",
  "@id": `${BASE_URL}/locations/${citySlug}#place`,
  name: city,
  url: `${BASE_URL}/locations/${citySlug}`,
});
