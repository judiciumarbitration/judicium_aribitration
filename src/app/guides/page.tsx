import { legislationIn, legislationCitations } from "@/data/legislation";
import { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/Section";
import Button from "@/components/Button";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getGuides } from "@/data/guides";
import { getServiceLineBySlug } from "@/data/serviceLines";
import { getPracticeAreaBySlug } from "@/data/practiceAreas";
import { pageProvenance } from "@/lib/schemaGraph";
import FaqSection from "@/components/FaqSection";
import { guidesHubFaqs } from "@/data/hubFaqs";

const BASE_URL = "https://www.judiciumarbitration.com";

/**
 * /guides — the information and guide hub.
 *
 * The parent of the guide layer and the page that makes it a set rather than
 * sixteen loose documents. The plan treats this layer as the firm's principal
 * link target, so the hub is also the page an external site would most
 * naturally cite when referring to the firm's reference material as a whole.
 */

export const metadata: Metadata = {
  title: "Legal Guides and Checklists",
  description:
    "Reference guides to the processes, deadlines and documents behind GST notices, cheque bounce, company registration, employment disputes and arbitration.",
  alternates: {
    canonical: `${BASE_URL}/guides`,
    languages: { "en-IN": `${BASE_URL}/guides`, "x-default": `${BASE_URL}/guides` },
  },
  openGraph: {
    title: "Legal Guides and Checklists | Judicium Arbitration",
    description:
      "Complete process guides, document checklists and statutory timelines, written as reference material rather than marketing.",
    type: "website",
    locale: "en_IN",
    siteName: "Judicium Arbitration",
    url: `${BASE_URL}/guides`,
  },
};

export default function GuidesHubPage() {
  const guides = getGuides();
  const pageUrl = `${BASE_URL}/guides`;

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${pageUrl}#guides`,
    name: "Legal guides and checklists",
    numberOfItems: guides.length,
    itemListElement: guides.map((g, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${BASE_URL}/guides/${g.slug}`,
      name: g.title,
    })),
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Guides", item: pageUrl },
    ],
  };

  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: "Legal Guides and Checklists",
    inLanguage: "en-IN",
    isPartOf: { "@type": "WebSite", "@id": `${BASE_URL}/#website` },
    ...pageProvenance({
      layer: "week4",
      about: `${pageUrl}#guides`,
      mentions: guides.map((g) => ({
        "@type": "HowTo",
        "@id": `${BASE_URL}/guides/${g.slug}#howto`,
        name: g.title,
        url: `${BASE_URL}/guides/${g.slug}`,
      })),
    }),
    ...legislationCitations(
      legislationIn(
        guides.flatMap((g) => g.statutes ?? []),
        guides.map((g) => g.standfirst),
        guidesHubFaqs.map((f) => f.answer)
      )
    ),
    ...legislationCitations(legislationIn(guides.map((g) => g.standfirst))),
    breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    mainEntity: { "@id": `${pageUrl}#guides` },
  };

  return (
    <main className="min-h-screen pt-20 sm:pt-22 md:pt-24 bg-bg-dark">
      {[itemList, breadcrumb, collection].map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}

      <section className="relative py-14 sm:py-16 lg:py-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_80%_at_50%_-20%,rgba(240,194,70,0.14),transparent_60%)]" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Guides" }]} />
          </div>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold-primary/10 border border-gold-primary/30 rounded-full mb-5">
              <span className="text-gold-secondary text-xs font-semibold uppercase tracking-widest">
                Reference
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-white tracking-tight leading-[1.05] mb-5">
              Guides and Checklists
            </h1>
            <p className="text-base sm:text-lg text-foreground/75 leading-relaxed">
              Reference material rather than marketing: the complete process,
              the statutory deadlines, the documents you need and the mistakes
              that cost people their case. Written to be the page you keep open
              while you deal with the thing.
            </p>
          </div>
        </div>
      </section>

      <Section>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {guides.map((g) => {
              // Both carry shortTitle, but they are different types, so the
              // label is resolved here rather than narrowed at the call site.
              const parentLabel = g.serviceSlug
                ? getServiceLineBySlug(g.serviceSlug)?.shortTitle
                : g.practiceSlug
                  ? getPracticeAreaBySlug(g.practiceSlug)?.shortTitle
                  : undefined;
              return (
                <Link
                  key={g.slug}
                  href={`/guides/${g.slug}`}
                  className="group flex flex-col bg-bg-alt-dark p-6 rounded-xl border border-gold-primary/20 hover:border-gold-primary/50 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="w-12 h-12 mb-4 bg-gold-primary/10 border border-gold-primary/20 rounded-lg flex items-center justify-center">
                    <span className="text-2xl" aria-hidden>
                      {g.icon}
                    </span>
                  </div>
                  <h2 className="text-white group-hover:text-gold-primary text-base sm:text-lg font-semibold leading-tight mb-2 transition-colors">
                    {g.shortTitle}
                  </h2>
                  <p className="text-white/55 text-sm leading-relaxed flex-1">
                    {g.standfirst}
                  </p>
                  {parentLabel && (
                    <span className="mt-4 text-[11px] uppercase tracking-wider text-gold-secondary/70">
                      {parentLabel}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </Section>

      {/* W6-05: hub FAQ via FaqSection — renders and emits from one array. */}
      <FaqSection
        qa={guidesHubFaqs}
        pageUrl={`${BASE_URL}/guides`}
        heading="Using these guides"
        eyebrow="Before you start"
      />

      <Section variant="gold">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-bg-dark mb-3">
            Holding a document with a date on it?
          </h2>
          <p className="text-bg-dark/80 mb-7 leading-relaxed">
            The guides cover the general position. Deadlines turn on the
            specific facts — if yours is running, speak to someone.
          </p>
          <Button href="/contact">Speak to an advocate</Button>
        </div>
      </Section>
    </main>
  );
}
