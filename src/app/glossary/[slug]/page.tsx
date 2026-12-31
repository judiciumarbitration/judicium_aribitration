import { Metadata } from "next";
import { legislationIn, legislationCitations } from "@/data/legislation";
import { pageProvenance } from "@/lib/schemaGraph";
import Link from "next/link";
import { notFound } from "next/navigation";
import Section from "@/components/Section";
import Button from "@/components/Button";
import { nextStepsFor } from "@/data/glossaryRoutes";
import Breadcrumbs from "@/components/Breadcrumbs";
import { practiceSupport } from "@/data/practiceSupport";
import { getPracticeAreaBySlug } from "@/data/practiceAreas";
import {
  getGlossaryTermBySlug,
  getAllGlossarySlugs,
  getRelatedGlossaryTerms,
  GlossaryTerm,
} from "@/data/glossary";

const BASE_URL = "https://www.judiciumarbitration.com";

interface PageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Individual glossary term pages — e.g. /glossary/section-9-arbitration-act.
 *
 * The /glossary hub answers "what are the key terms"; these per-term pages target
 * the precise definitional query an answer engine resolves ("what is Section 9",
 * "what is CIRP", "seat vs venue"). Each is a standalone DefinedTerm entity with a
 * self-contained one-sentence answer (speakable / citation-ready), a practical
 * expansion, the governing statutes, and links across to related terms — turning
 * the glossary from one page into 30 indexable AEO surfaces.
 * See docs/SEO-PLAYBOOK.md → "Phase 2".
 */
export async function generateStaticParams() {
  return getAllGlossarySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const term = getGlossaryTermBySlug(slug);
  if (!term) return { title: "Term Not Found" };

  const pageUrl = `${BASE_URL}/glossary/${term.slug}`;
  // "What is X? — Definition" plus the 23-character brand suffix overflows
  // the ~62 characters Google renders for any term longer than about 20.
  // That was 28 of the 42 terms. The long form is kept where it fits,
  // because it mirrors the question a reader actually types; longer terms
  // fall back to the term itself, which is what they searched for anyway.
  const longForm = `What is ${term.term}? — Definition`;
  // One term — "Section 138 (Negotiable Instruments Act)" — is itself
  // 40 characters, so even the bare term overflows. The parenthetical is
  // dropped for the tag; the H1 and the DefinedTerm name keep it.
  const bare = term.term.replace(/\s*\([^)]*\)\s*$/, "");
  const title =
    longForm.length <= 39 ? longForm : term.term.length <= 39 ? term.term : bare;
  const description =
    term.shortDefinition.length > 155
      ? `${term.shortDefinition.slice(0, 152)}…`
      : term.shortDefinition;

  return {
    title,
    description,
    alternates: {
      canonical: pageUrl,
      languages: { "en-IN": pageUrl, "x-default": pageUrl },
    },
    openGraph: {
      title: `${term.term} — Glossary | Judicium Arbitration`,
      description,
      type: "article",
      locale: "en_IN",
      siteName: "Judicium Arbitration",
      url: pageUrl,
    },
    twitter: {
      card: "summary_large_image",
      title: `${term.term} — Glossary | Judicium Arbitration`,
      description,
    },
  };
}

function buildSchemas(term: GlossaryTerm) {
  const pageUrl = `${BASE_URL}/glossary/${term.slug}`;

  const definedTermSchema = {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    "@id": `${pageUrl}#definedterm`,
    name: term.term,
    description: term.shortDefinition,
    url: pageUrl,
    inDefinedTermSet: {
      "@type": "DefinedTermSet",
      "@id": `${BASE_URL}/glossary#glossary`,
      name: "Judicium Arbitration — Arbitration & Commercial Law Glossary",
      url: `${BASE_URL}/glossary`,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Glossary",
        item: `${BASE_URL}/glossary`,
      },
      { "@type": "ListItem", position: 3, name: term.term, item: pageUrl },
    ],
  };

  // FAQPage framing the definition as the "What is …?" question answer engines ask.
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    mainEntity: [
      {
        "@type": "Question",
        name: `What is ${term.term}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `${term.shortDefinition} ${term.explanation}`,
        },
      },
    ],
  };

  const speakableSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: `What is ${term.term}?`,
    inLanguage: "en-IN",
    isPartOf: { "@type": "WebSite", "@id": `${BASE_URL}/#website` },
    ...legislationCitations(legislationIn(term.relatedActs)),
    /**
     * W6-04: the term's own category set and its sibling terms, as `mentions`.
     *
     * A glossary entry is only useful in relation to the terms around it —
     * "seat" means little without "venue" — and an answer engine resolving a
     * definition benefits from knowing which set it belongs to.
     */
    ...pageProvenance({
      layer: "phase1",
      about: `${pageUrl}#definedterm`,
      mentions: [
        {
          "@type": "DefinedTermSet",
          "@id": `${BASE_URL}/glossary#termset`,
          name: "Judicium Arbitration Legal Glossary",
          url: `${BASE_URL}/glossary`,
        },
        ...getRelatedGlossaryTerms(term.slug)
          .slice(0, 5)
          .map((t: { slug: string; term: string }) => ({
            "@type": "DefinedTerm",
            "@id": `${BASE_URL}/glossary/${t.slug}#definedterm`,
            name: t.term,
            url: `${BASE_URL}/glossary/${t.slug}`,
          })),
      ],
    }),
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", ".glossary-def", ".glossary-explanation"],
    },
    breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
  };

  return [definedTermSchema, breadcrumbSchema, faqSchema, speakableSchema];
}

export default async function GlossaryTermPage({ params }: PageProps) {
  const { slug } = await params;
  const term = getGlossaryTermBySlug(slug);

  if (!term) notFound();

  const schemas = buildSchemas(term);
  const related = getRelatedGlossaryTerms(term.slug);

  // Practice pages that turn on the same statute as this term.
  //
  // Derived from the Legislation entities built in W3-03 rather than from a
  // hand-maintained map: if `legislationIn()` resolves this term and a
  // support page to the same statute, they are about the same law and the
  // link is real. Pages added later are connected without anyone wiring
  // them. Capped at three so a statute like the CPC, which appears almost
  // everywhere, does not flood the section.
  const termLaws = new Set(
    legislationIn(term.relatedActs, term.shortDefinition).map((l) => l.key)
  );
  const relatedSupport = practiceSupport
    .filter((sp) =>
      legislationIn(sp.provision, sp.intro).some((l) => termLaws.has(l.key))
    )
    .slice(0, 3);

  /**
   * W7-01: routes de-duplicated against `relatedSupport`.
   *
   * The statute-derived "Where this comes up" section below already links to
   * matching practice-support pages, and it fires on 33 of the 42 terms. The
   * first version of this block repeated those links under an identical "In
   * practice" eyebrow, which is duplication rather than a next step. Anything
   * already shown there is dropped here.
   */
  const supportHrefs = new Set(
    relatedSupport.map((sp) => `/practice-areas/${sp.parentSlug}/${sp.slug}`)
  );
  const nextSteps = nextStepsFor(term.category);
  const nextRoutes = nextSteps.routes.filter((r) => !supportHrefs.has(r.href));

  return (
    <main className="min-h-screen pt-20 sm:pt-22 md:pt-24 bg-bg-dark">
      {schemas.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      {/* Hero */}
      <section className="relative py-14 sm:py-16 lg:py-20 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_80%_at_50%_-20%,rgba(240,194,70,0.14),transparent_60%)]" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="mb-6">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Glossary", href: "/glossary" },
                { label: term.term },
              ]}
            />
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold-primary/10 border border-gold-primary/30 rounded-full mb-5">
            <span className="text-gold-secondary text-xs font-semibold uppercase tracking-widest">
              {term.category} · Glossary
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gold-primary tracking-tight mb-5">
            What is {term.term}?
          </h1>

          {/* One-sentence definition — self-contained, citation-ready (AEO/voice) */}
          <div className="glossary-def relative bg-linear-to-br from-gold-primary/10 via-gold-primary/5 to-transparent border-l-4 border-gold-primary p-5 sm:p-6 rounded-r-2xl">
            <p className="text-base sm:text-lg text-foreground/90 leading-relaxed font-medium">
              {term.shortDefinition}
            </p>
          </div>
        </div>
      </section>

      {/* Explanation */}
      <Section>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-gold-primary mb-5">
            In practice
          </h2>
          <p className="glossary-explanation text-base sm:text-lg text-foreground/80 leading-relaxed">
            {term.explanation}
          </p>

          {term.relatedActs.length > 0 && (
            <div className="mt-8 bg-bg-alt-dark border border-gold-primary/20 rounded-xl p-5 sm:p-6">
              <span className="text-xs uppercase tracking-wider font-semibold text-gold-secondary">
                Governing statutes
              </span>
              <ul className="mt-3 flex flex-wrap gap-2">
                {term.relatedActs.map((act) => (
                  <li
                    key={act}
                    className="px-3 py-1.5 bg-gold-primary/10 border border-gold-primary/20 rounded-full text-xs sm:text-sm text-foreground/80"
                  >
                    {act}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <p className="mt-8 text-sm sm:text-base text-foreground/70">
            Back to the full{" "}
            <Link
              href="/glossary"
              className="text-gold-primary hover:underline font-semibold"
            >
              arbitration &amp; commercial law glossary
            </Link>
            , or read our in-depth{" "}
            <Link
              href="/insights"
              className="text-gold-primary hover:underline font-semibold"
            >
              legal insights
            </Link>
            .
          </p>
        </div>
      </Section>

      {/* Where the term is actually used — statute-derived, see above. */}
      {relatedSupport.length > 0 && (
        <Section>
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8">
              <div className="inline-block px-4 py-2 bg-gold-primary/10 border border-gold-primary/20 rounded-full mb-4">
                <span className="text-gold-secondary text-sm font-semibold uppercase tracking-wider">
                  In practice
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gold-primary">
                Where this comes up
              </h2>
              <p className="mt-3 text-foreground/65 max-w-2xl mx-auto">
                Matters under the same legislation that we act on.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedSupport.map((sp) => {
                const area = getPracticeAreaBySlug(sp.parentSlug);
                return (
                  <Link
                    key={sp.slug}
                    href={`/practice-areas/${sp.parentSlug}/${sp.slug}`}
                    className="group rounded-xl border border-gold-primary/20 bg-gold-primary/5 p-5 hover:border-gold-primary/50 transition-colors"
                  >
                    <span className="block text-white group-hover:text-gold-primary font-semibold text-sm mb-1.5 leading-snug transition-colors">
                      {sp.shortTitle}
                    </span>
                    <span className="block text-xs text-foreground/60 mb-2">
                      {sp.provision}
                    </span>
                    {area && (
                      <span className="block text-[11px] uppercase tracking-wider text-gold-secondary/70">
                        {area.shortTitle}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        </Section>
      )}

      {/* Related terms — internal linking */}
      {related.length > 0 && (
        <Section variant="dark">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <div className="inline-block px-4 py-2 bg-gold-primary/10 border border-gold-primary/20 rounded-full mb-4">
                <span className="text-gold-secondary text-sm font-semibold uppercase tracking-wider">
                  Related Terms
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gold-primary">
                Keep reading
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {related.map((t) => (
                <Link
                  key={t.slug}
                  href={`/glossary/${t.slug}`}
                  className="group flex flex-col gap-1.5 p-5 bg-bg-alt-dark border border-gold-primary/20 rounded-xl hover:border-gold-primary/50 hover:-translate-y-0.5 transition-all"
                >
                  <span className="text-sm font-semibold text-gold-primary group-hover:text-gold-secondary transition-colors">
                    {t.term}
                  </span>
                  <span className="text-xs text-foreground/65 leading-relaxed line-clamp-3">
                    {t.shortDefinition}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* W7-01: where this term leads in practice.

          The glossary draws the largest share of the site's impressions and
          converted almost none of it, because every entry ended on the same
          generic invitation to book a consultation. Someone who has just
          looked up "cirp full form" is not ready for that — they wanted the
          definition. These are the pieces of work the term actually implies,
          named specifically, so there is a step between reading and
          instructing. */}
      {nextRoutes.length > 0 && (
      <Section>
        <div className="max-w-4xl mx-auto">
          <div className="mb-7">
            <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-secondary/70 mb-2">
              Next step
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-gold-primary tracking-tight">
              If this applies to you
            </h2>
            <div className="mt-4 h-px w-24 bg-linear-to-r from-gold-primary to-transparent" />
          </div>

          <p className="text-base text-foreground/75 leading-relaxed mb-7 max-w-3xl">
            {nextSteps.intro}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {nextRoutes.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="group rounded-xl border border-gold-primary/20 bg-bg-alt-dark px-5 py-4 hover:border-gold-primary/50 transition-colors"
              >
                <span className="block text-sm font-semibold text-white group-hover:text-gold-primary transition-colors mb-1">
                  {r.label}
                </span>
                <span className="block text-xs text-foreground/60 leading-relaxed">
                  {r.blurb}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </Section>
      )}

      {/* CTA */}
      <Section variant="gold">
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="relative bg-linear-to-r from-gold-primary/20 to-gold-secondary/20 p-8 sm:p-10 md:p-12 rounded-3xl border border-gold-primary/40">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3">
              Facing a {term.category.toLowerCase()} matter?
            </h2>
            <p className="text-base sm:text-lg text-white/70 mb-6">
              If a notice or an order has already arrived, send a photograph of
              the first page. We will confirm what it is and how long you have
              before you decide anything.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" size="lg" href="/contact">
                Book a Consultation
              </Button>
              <Button variant="secondary" size="lg" href="/practice-areas">
                Explore Practice Areas
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
