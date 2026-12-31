import { Metadata } from "next";
import Section from "@/components/Section";
import Breadcrumbs from "@/components/Breadcrumbs";
import NoticeDecoder, { DecoderEntry } from "@/components/NoticeDecoder";
import { noticeTypes } from "@/data/noticeTypes";
import { getServiceLineBySlug } from "@/data/serviceLines";
import { pageProvenance } from "@/lib/schemaGraph";
import { legislationIn, legislationCitations } from "@/data/legislation";

const BASE_URL = "https://www.judiciumarbitration.com";
const PAGE = `${BASE_URL}/tools/notice-decoder`;

/**
 * Notice decoder — the second of the plan's two Month 3 tools.
 *
 * It answers the question that comes before the deadline: what is this
 * document? A form number at the top of a page means nothing to a business
 * owner, and "DRC-01A" is exactly what they type into Google. This page
 * matches that search and routes them to the notice page built for it.
 *
 * Built entirely from `noticeTypes.ts` — no new content, no second source of
 * truth to drift.
 */

export const metadata: Metadata = {
  title: "Notice Decoder — What Is This Notice?",
  description:
    "Type the form number on your notice — DRC-01, ASMT-10, REG-17, 148A, 143(2) — and see what it is, how long you have, and what happens if you ignore it.",
  alternates: {
    canonical: PAGE,
    languages: { "en-IN": PAGE, "x-default": PAGE },
  },
  openGraph: {
    title: "Notice Decoder | Judicium Arbitration",
    description:
      "What is this notice? Search by form number or section and find out what it means and how long you have.",
    type: "website",
    locale: "en_IN",
    siteName: "Judicium Arbitration",
    url: PAGE,
  },
};

export default function NoticeDecoderPage() {
  const entries: DecoderEntry[] = noticeTypes.map((n) => {
    const svc = getServiceLineBySlug(n.parentSlug);
    return {
      slug: n.slug,
      href: `/services/${n.parentSlug}/${n.slug}`,
      title: n.title,
      shortTitle: n.shortTitle ?? n.title,
      provision: n.provision,
      whatItIs: n.whatItIs,
      deadline: n.deadline,
      ifIgnored: n.ifIgnored,
      group: svc?.shortTitle ?? "Other",
      // Everything a person might type: the form number, the section, the
      // name, and the keywords the page already targets.
      terms: [n.title, n.shortTitle ?? "", n.provision, n.slug, ...n.keywords],
    };
  });

  const laws = legislationIn(
    noticeTypes.map((n) => n.provision),
    noticeTypes.map((n) => n.whatItIs)
  );

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${PAGE}#notices`,
    name: "Indian legal and tax notices, decoded",
    numberOfItems: entries.length,
    itemListElement: entries.map((e, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: e.title,
      url: `${BASE_URL}${e.href}`,
    })),
  };

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${PAGE}#app`,
    name: "Notice Decoder",
    url: PAGE,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    inLanguage: "en-IN",
    description:
      "Identifies an Indian legal or tax notice from its form number or section, and states what it is, the period to reply, and the consequence of not replying.",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    provider: { "@id": `${BASE_URL}/#organization` },
  };

  // One Q&A per notice — this is the "what is X" shape an answer engine
  // lifts, and it is the reason this page is worth building as well as the
  // individual notice pages.
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${PAGE}#faq`,
    mainEntity: entries.map((e) => ({
      "@type": "Question",
      name: `What is ${e.shortTitle}?`,
      acceptedAnswer: {
        "@type": "Answer",
        text: `${e.whatItIs} ${e.deadline}`,
      },
    })),
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${PAGE}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Tools", item: `${BASE_URL}/tools` },
      { "@type": "ListItem", position: 3, name: "Notice decoder", item: PAGE },
    ],
  };

  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${PAGE}#webpage`,
    url: PAGE,
    name: "Notice Decoder",
    inLanguage: "en-IN",
    isPartOf: { "@type": "WebSite", "@id": `${BASE_URL}/#website` },
    ...pageProvenance({
      layer: "week5",
      about: `${PAGE}#notices`,
      mentions: noticeTypes.map((n) => ({
        "@type": "WebPage",
        "@id": `${BASE_URL}/services/${n.parentSlug}/${n.slug}#webpage`,
        name: n.title,
        url: `${BASE_URL}/services/${n.parentSlug}/${n.slug}`,
      })),
    }),
    ...legislationCitations(laws),
    breadcrumb: { "@id": `${PAGE}#breadcrumb` },
    mainEntity: { "@id": `${PAGE}#notices` },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", ".tool-intro"],
    },
  };

  return (
    <main className="min-h-screen pt-20 sm:pt-22 md:pt-24 bg-bg-dark">
      {[appSchema, itemList, faq, breadcrumb, webPage].map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}

      <section className="relative py-12 sm:py-14 lg:py-16 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_80%_at_50%_-20%,rgba(240,194,70,0.13),transparent_60%)]" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Tools", href: "/tools" },
                { label: "Notice decoder" },
              ]}
            />
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold-primary/10 border border-gold-primary/30 rounded-full mb-5">
            <span className="text-gold-secondary text-xs font-semibold uppercase tracking-widest">
              Free tool
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-white tracking-tight leading-[1.1] mb-4">
            What Is This Notice?
          </h1>

          <p className="tool-intro text-base sm:text-lg text-foreground/75 leading-relaxed">
            The form number is printed at the top of the document. Type it
            here and find out what it is, how long you have, and what happens
            if you leave it.
          </p>
        </div>
      </section>

      <Section>
        <div className="max-w-4xl mx-auto">
          <NoticeDecoder entries={entries} />
        </div>
      </Section>
    </main>
  );
}
