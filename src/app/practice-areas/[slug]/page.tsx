import { Metadata } from "next";
import { legislationIn, legislationCitations } from "@/data/legislation";
import { cityOffices } from "@/data/localBusinessSchemas";
import { placeRef, pageProvenance } from "@/lib/schemaGraph";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getPracticeAreaBySlug,
  getAllPracticeAreaSlugs,
  getRelatedPracticeAreas,
  PracticeArea,
} from "@/data/practiceAreas";
import { getHowToForPractice } from "@/data/practiceAreaHowTos";
import {
  getInsightsByCategory,
  InsightCategory,
} from "@/data/insights";
import { getCitiesForPractice } from "@/data/cityPracticeContent";
import { getCityBySlug } from "@/data/localBusinessSchemas";
import Section from "@/components/Section";
import Button from "@/components/Button";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LawIcons } from "@/components/Icons";

import { clampDescription } from "@/lib/seoText";
import { getSupportFor } from "@/data/practiceSupport";

const BASE_URL = "https://www.judiciumarbitration.com";

// Maps a practice-area slug to the insights category whose articles are most relevant,
// so each service page can surface related editorial content (topical internal linking).
const practiceInsightCategory: Record<string, InsightCategory> = {
  "arbitration-alternative-dispute-resolution": "Arbitration & ADR",
  "dispute-resolution-litigation": "Arbitration & ADR",
  "banking-finance": "Banking & Finance",
  "insolvency-bankruptcy": "Insolvency",
  "real-estate-urban-development": "Real Estate",
  "corporate-commercial": "Corporate",
  "corporate-mergers-acquisitions": "Corporate",
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllPracticeAreaSlugs();
  return slugs.map((slug) => ({
    slug: slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const practiceArea = getPracticeAreaBySlug(slug);

  if (!practiceArea) {
    return {
      title: "Practice Area Not Found",
    };
  }

  return {
    // W1-06: demand-led title. `title` stays the canonical service name for
    // schema and breadcrumbs; `seoTitle` is what searchers actually type.
    title: practiceArea.seoTitle,
    description: clampDescription(practiceArea.metaDescription),
    // Week 10: meta keywords removed; practiceArea.keywords are now surfaced as a
    // visible "Common searches" topic section on the page and in the schema.
    openGraph: {
      title: `${practiceArea.seoTitle} | Judicium Arbitration`,
      description: clampDescription(practiceArea.metaDescription),
      type: "article",
      locale: "en_IN",
      siteName: "Judicium Arbitration",
      url: `${BASE_URL}/practice-areas/${slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${practiceArea.seoTitle} | Judicium Arbitration`,
      description: clampDescription(practiceArea.metaDescription),
    },
    alternates: {
      canonical: `${BASE_URL}/practice-areas/${slug}`,
      languages: {
        "en-IN": `${BASE_URL}/practice-areas/${slug}`,
        "x-default": `${BASE_URL}/practice-areas/${slug}`,
      },
    },
  };
}

function generateStructuredData(practiceArea: PracticeArea, slug: string) {
  const pageUrl = `${BASE_URL}/practice-areas/${slug}`;

  // Service schema — what the firm offers in this practice area
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "@id": `${pageUrl}#service`,
    name: practiceArea.title,
    description: clampDescription(practiceArea.metaDescription),
    provider: {
      "@type": "LegalService",
      "@id": `${BASE_URL}/#organization`,
      name: "Judicium Arbitration",
      url: BASE_URL,
    },
    serviceType: practiceArea.shortTitle,
    areaServed: [
      { "@type": "City", name: "New Delhi" },
      { "@type": "City", name: "Gurgaon" },
      { "@type": "City", name: "Noida" },
      { "@type": "City", name: "Chandigarh" },
      { "@type": "City", name: "Jaipur" },
      { "@type": "City", name: "Panipat" },
      { "@type": "City", name: "Prayagraj" },
      { "@type": "City", name: "Lucknow" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${practiceArea.shortTitle} Services`,
      itemListElement: practiceArea.content.services.map((svc, idx) => ({
        "@type": "Offer",
        position: idx + 1,
        itemOffered: { "@type": "Service", name: svc },
      })),
    },
    url: pageUrl,
  };

  // LegalArticle schema — flags this page as authoritative legal content for AI/citation systems.
  // Without this, answer engines treat the page as a product/service listing rather than reference content.
  const legalArticleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${pageUrl}#article`,
    headline: practiceArea.title,
    description: clampDescription(practiceArea.metaDescription),
    articleSection: practiceArea.shortTitle,
    inLanguage: "en-IN",
    url: pageUrl,
    mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
    isPartOf: { "@type": "WebSite", "@id": `${BASE_URL}/#website` },
    ...legislationCitations(legislationIn(practiceArea.content.relatedActs, practiceArea.content.overview)),
    ...pageProvenance({ layer: "phase1" }),
    about: practiceArea.content.relatedActs
      ? practiceArea.content.relatedActs.map((act) => ({
          "@type": "Legislation",
          name: act,
          legislationJurisdiction: "IN",
        }))
      : undefined,
    keywords: practiceArea.keywords.join(", "),
    author: {
      "@type": "LegalService",
      "@id": `${BASE_URL}/#organization`,
      name: "Judicium Arbitration",
      url: BASE_URL,
    },
    publisher: {
      "@type": "LegalService",
      "@id": `${BASE_URL}/#organization`,
      name: "Judicium Arbitration",
      logo: {
        "@type": "ImageObject",
        url: `${BASE_URL}/logo.jpeg`,
      },
    },
    datePublished: "2026-01-01",
    dateModified: new Date().toISOString().split("T")[0],
    image: `${BASE_URL}/logo.jpeg`,
  };

  // Speakable schema — voice/AEO optimisation, marks the key answer regions
  const speakableSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: practiceArea.title,
    description: clampDescription(practiceArea.metaDescription),
    inLanguage: "en-IN",
    isPartOf: { "@type": "WebSite", "@id": `${BASE_URL}/#website` },
    /**
     * W6-04: the cities this practice is offered from, as `mentions`.
     *
     * Each practice area has a page per city beneath it. Naming those places
     * is what lets "arbitration lawyer in Jaipur" resolve through the graph
     * rather than through string matching alone.
     */
    ...pageProvenance({
      layer: "phase1",
      mentions: cityOffices.map((o) => placeRef(o.slug, o.city)),
    }),
    primaryImageOfPage: { "@type": "ImageObject", url: `${BASE_URL}/logo.jpeg` },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [
        "h1",
        ".practice-area-tldr",
        ".faq-question",
        ".faq-answer",
      ],
      xpath: ["/html/head/title"],
    },
    breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
  };

  // BreadcrumbList schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: BASE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Practice Areas",
        item: `${BASE_URL}/practice-areas`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: practiceArea.shortTitle,
        item: pageUrl,
      },
    ],
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const schemas: Record<string, any>[] = [
    serviceSchema,
    legalArticleSchema,
    speakableSchema,
    breadcrumbSchema,
  ];

  // FAQ schema (if FAQs exist) — Q&A pairs are the #1 source of AI answer citations
  if (practiceArea.content.faqs && practiceArea.content.faqs.length > 0) {
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: practiceArea.content.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    };
    schemas.push(faqSchema);
  }

  // HowTo schema (if a process-specific HowTo is defined for this area)
  // — drives voice / AEO "how to X" query inclusion.
  const howTo = getHowToForPractice(slug);
  if (howTo) {
    const howToSchema = {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "@id": `${pageUrl}#howto`,
      name: howTo.name,
      description: howTo.description,
      totalTime: howTo.totalTime,
      estimatedCost: { "@type": "MonetaryAmount", currency: "INR", value: "0" },
      tool: [],
      supply: [],
      step: howTo.steps.map((s, idx) => ({
        "@type": "HowToStep",
        position: idx + 1,
        name: s.name,
        text: s.text,
        ...(s.url ? { url: s.url } : {}),
      })),
    };
    schemas.push(howToSchema);
  }

  return schemas;
}

export default async function PracticeAreaPage({ params }: PageProps) {
  const { slug } = await params;
  const practiceArea = getPracticeAreaBySlug(slug);
  const supportPages = getSupportFor(slug);

  if (!practiceArea) {
    notFound();
  }

  const structuredData = generateStructuredData(practiceArea, slug);
  const howTo = getHowToForPractice(slug);
  const insightCategory = practiceInsightCategory[slug];
  const relatedInsights = insightCategory
    ? getInsightsByCategory(insightCategory, 3)
    : [];
  // Cities with a dedicated local landing page for this practice (internal linking)
  const practiceCities = getCitiesForPractice(slug)
    .map((citySlug) => getCityBySlug(citySlug))
    .filter((o): o is NonNullable<typeof o> => Boolean(o));

  return (
    <main className="min-h-screen pt-20 sm:pt-22 md:pt-24">
      {structuredData.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      {/* Hero Section */}
      <section className="relative bg-bg-dark py-16 sm:py-20 lg:py-24 overflow-hidden">
        {/* Premium gradient overlays */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_80%_at_50%_-20%,rgba(240,194,70,0.15),transparent_60%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_80%_80%,rgba(229,179,42,0.10),transparent_50%)]" />
        </div>

        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.04]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, #F0C246 1px, transparent 0)`,
              backgroundSize: '32px 32px',
            }}
          ></div>
        </div>

        {/* Floating Icons */}
        <div className="absolute left-[5%] top-[20%] opacity-[0.12]">
          <LawIcons.Gavel className="w-20 h-20 text-gold-primary" />
        </div>
        <div className="absolute right-[8%] bottom-[25%] opacity-[0.10]">
          <LawIcons.Document className="w-16 h-16 text-gold-primary" />
        </div>

        {/* Corner frames */}
        <div className="absolute top-6 left-6 w-12 h-12 border-l-2 border-t-2 border-gold-primary/30" />
        <div className="absolute top-6 right-6 w-12 h-12 border-r-2 border-t-2 border-gold-primary/30" />
        <div className="absolute bottom-6 left-6 w-12 h-12 border-l-2 border-b-2 border-gold-primary/30" />
        <div className="absolute bottom-6 right-6 w-12 h-12 border-r-2 border-b-2 border-gold-primary/30" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          {/* Breadcrumb (shared component — matches BreadcrumbList schema above) */}
          <div className="mb-6 sm:mb-8">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Practice Areas", href: "/practice-areas" },
                { label: practiceArea.shortTitle },
              ]}
            />
          </div>

          {/* Title */}
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-4 mb-4 sm:mb-6">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-linear-to-br from-gold-primary to-gold-secondary rounded-2xl flex items-center justify-center shadow-lg shadow-gold-primary/30">
                <span className="text-3xl sm:text-4xl">{practiceArea.icon}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gold-primary">
                {practiceArea.h1}
              </h1>
            </div>
            <p className="text-lg sm:text-xl md:text-2xl text-white/80 leading-relaxed">
              {practiceArea.description}
            </p>
          </div>
        </div>
      </section>

      {/* Quick Answer / TL;DR — citation-ready block for AI answer engines (AEO) */}
      <Section>
        <div className="max-w-4xl mx-auto">
          <div className="practice-area-tldr relative bg-linear-to-br from-gold-primary/10 via-gold-primary/5 to-transparent border-l-4 border-gold-primary p-6 sm:p-8 rounded-r-2xl mb-10">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-gold-primary">
                Quick Answer
              </span>
              <span className="text-foreground/40 text-xs">·</span>
              <span className="text-xs text-foreground/60">
                Judicium Arbitration — {practiceArea.shortTitle}
              </span>
            </div>
            <p className="text-base sm:text-lg text-foreground/90 leading-relaxed font-medium">
              {clampDescription(practiceArea.metaDescription)}
            </p>
            <p className="mt-3 text-sm text-foreground/65 leading-relaxed">
              Available across{" "}
              <Link
                href="/locations"
                className="text-gold-primary hover:underline font-semibold"
              >
                New Delhi, Gurgaon, Noida, Chandigarh, Jaipur, Panipat, Prayagraj and Lucknow
              </Link>
              .{" "}
              <Link
                href="/contact"
                className="text-gold-primary hover:underline font-semibold"
              >
                Book a consultation
              </Link>{" "}
              or call us — details on the <a href="/contact" className="text-gold-primary font-semibold hover:underline">contact page</a>.
            </p>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gold-primary mb-6">
            Overview
          </h2>
          <p className="text-base sm:text-lg text-foreground/80 leading-relaxed">
            {practiceArea.content.overview}
          </p>
        </div>
      </Section>

      {/* Supporting pages — transactional depth beneath this practice area */}
      {supportPages.length > 0 && (
        <Section>
          <div className="max-w-5xl mx-auto">
            <div className="mb-7">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-secondary/70 mb-2">
                Specific work
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-gold-primary tracking-tight">
                How we run these matters
              </h2>
              <div className="mt-4 h-px w-24 bg-linear-to-r from-gold-primary to-transparent" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {supportPages.map((sp) => (
                <Link
                  key={sp.slug}
                  href={`/practice-areas/${sp.parentSlug}/${sp.slug}`}
                  className="group rounded-xl border border-gold-primary/15 bg-bg-alt-dark/50 p-5 hover:border-gold-primary/45 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-secondary/70 mb-1.5">
                    {sp.provision}
                  </span>
                  <h3 className="font-display text-base font-semibold text-gold-primary leading-snug group-hover:text-gold-light transition-colors">
                    {sp.title}
                  </h3>
                  <p className="mt-2 text-xs text-foreground/60 leading-relaxed line-clamp-2">
                    {sp.whenToAct}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* Services Section */}
      <Section variant="dark">
        <div className="absolute right-[5%] top-[15%] opacity-[0.08]">
          <LawIcons.Shield className="w-24 h-24 text-gold-primary" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-5 py-2 bg-gold-primary/10 border border-gold-primary/30 rounded-full mb-6">
              <LawIcons.Document className="w-4 h-4 text-gold-primary" />
              <span className="text-gold-secondary text-sm font-semibold uppercase tracking-wider">
                Our Services
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
              What We <span className="text-gold-primary">Offer</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {practiceArea.content.services.map((service, index) => (
              <div
                key={index}
                className="group relative bg-bg-alt-dark p-5 sm:p-6 rounded-xl border border-gold-primary/20 hover:border-gold-primary/40 transition-all duration-300 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gold-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10 flex items-start gap-4">
                  <div className="shrink-0 w-10 h-10 bg-linear-to-br from-gold-primary to-gold-secondary rounded-lg flex items-center justify-center mt-0.5 shadow-lg shadow-gold-primary/20">
                    <svg
                      className="w-5 h-5 text-black"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <p className="text-sm sm:text-base text-white/80 leading-relaxed">{service}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Expertise Section */}
      <Section>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <div className="inline-block px-4 py-2 bg-gold-primary/10 border border-gold-primary/20 rounded-full mb-4">
              <span className="text-gold-secondary text-sm font-semibold uppercase tracking-wider">
                Our Expertise
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gold-primary">
              Areas of Specialization
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {practiceArea.content.expertise.map((item, index) => (
              <div
                key={index}
                className="group relative bg-linear-to-br from-bg-alt-dark to-bg-dark p-6 rounded-xl border border-gold-primary/20 hover:border-gold-primary/40 transition-all duration-300 text-center overflow-hidden"
              >
                <div className="absolute inset-0 bg-gold-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="w-12 h-12 mx-auto mb-4 bg-gold-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-2xl">{practiceArea.icon}</span>
                  </div>
                  <p className="text-sm sm:text-base text-foreground/80 font-medium">{item}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Why Choose Us Section */}
      <Section variant="dark">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <div className="inline-block px-4 py-2 bg-gold-primary/10 border border-gold-primary/20 rounded-full mb-4">
              <span className="text-gold-secondary text-sm font-semibold uppercase tracking-wider">
                Why Choose Us
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gold-primary mb-4">
              Why Judicium for {practiceArea.shortTitle}?
            </h2>
            <p className="text-base sm:text-lg text-foreground/70 max-w-3xl mx-auto">
              Our strategic positioning and deep expertise make us the preferred choice for legal services
              in North India
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {practiceArea.content.whyChooseUs.map((reason, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-5 sm:p-6 bg-linear-to-br from-bg-alt-dark to-bg-dark rounded-xl border border-gold-primary/10 hover:border-gold-primary/30 transition-all duration-300"
              >
                <div className="shrink-0">
                  <div className="w-8 h-8 bg-gold-primary/10 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-gold-primary" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
                <p className="text-sm sm:text-base text-foreground/80 leading-relaxed">{reason}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Related Acts Section (if available) */}
      {practiceArea.content.relatedActs && practiceArea.content.relatedActs.length > 0 && (
        <Section>
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10 sm:mb-12">
              <div className="inline-block px-4 py-2 bg-gold-primary/10 border border-gold-primary/20 rounded-full mb-4">
                <span className="text-gold-secondary text-sm font-semibold uppercase tracking-wider">
                  Legal Framework
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gold-primary">
                Relevant Laws & Regulations
              </h2>
            </div>

            <div className="bg-linear-to-br from-gold-primary/5 to-transparent p-6 sm:p-8 md:p-10 rounded-2xl border border-gold-primary/20">
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                {practiceArea.content.relatedActs.map((act, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-gold-primary shrink-0 mt-1"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-sm sm:text-base text-foreground/80">{act}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>
      )}

      {/* Process / How It Works Section (if a HowTo is defined for this area) */}
      {howTo && (
        <Section>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10 sm:mb-12">
              <div className="inline-block px-4 py-2 bg-gold-primary/10 border border-gold-primary/20 rounded-full mb-4">
                <span className="text-gold-secondary text-sm font-semibold uppercase tracking-wider">
                  The Process
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gold-primary mb-4">
                {howTo.name}
              </h2>
              <p className="text-base sm:text-lg text-foreground/70 max-w-3xl mx-auto">
                {howTo.description}
              </p>
            </div>

            <ol className="relative space-y-5 sm:space-y-6">
              {howTo.steps.map((step, index) => (
                <li
                  key={index}
                  className="relative flex items-start gap-4 sm:gap-6 bg-linear-to-br from-bg-alt-dark to-bg-dark p-5 sm:p-6 rounded-xl border border-gold-primary/15 hover:border-gold-primary/30 transition-all duration-300"
                >
                  <div className="shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-linear-to-br from-gold-primary to-gold-secondary rounded-full flex items-center justify-center font-bold text-black text-lg sm:text-xl shadow-lg shadow-gold-primary/20">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold text-gold-secondary mb-1.5">
                      {step.name}
                    </h3>
                    <p className="text-sm sm:text-base text-foreground/80 leading-relaxed">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-8 text-center text-sm text-foreground/60">
              This is a general guide. For advice on your specific matter,{" "}
              <Link href="/contact" className="text-gold-primary hover:underline font-semibold">
                speak to our {practiceArea.shortTitle} team
              </Link>
              .
            </p>
          </div>
        </Section>
      )}

      {/* FAQs Section (if available) */}
      {practiceArea.content.faqs && practiceArea.content.faqs.length > 0 && (
        <Section variant="dark">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10 sm:mb-12">
              <div className="inline-block px-4 py-2 bg-gold-primary/10 border border-gold-primary/20 rounded-full mb-4">
                <span className="text-gold-secondary text-sm font-semibold uppercase tracking-wider">
                  FAQs
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gold-primary">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-4 sm:space-y-6">
              {practiceArea.content.faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-linear-to-br from-bg-alt-dark to-bg-dark p-6 sm:p-8 rounded-xl border border-gold-primary/20"
                >
                  <h3 className="faq-question text-lg sm:text-xl font-semibold text-gold-secondary mb-3">
                    {faq.question}
                  </h3>
                  <p className="faq-answer text-sm sm:text-base text-foreground/80 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* Common Searches / Topics — surfaces the curated keyword set as VISIBLE,
          crawlable on-page content (Week 10) rather than an ignored meta tag. */}
      {practiceArea.keywords && practiceArea.keywords.length > 0 && (
        <Section>
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block px-4 py-2 bg-gold-primary/10 border border-gold-primary/20 rounded-full mb-4">
              <span className="text-gold-secondary text-sm font-semibold uppercase tracking-wider">
                Common Searches
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gold-primary mb-4">
              Topics We Advise On — {practiceArea.shortTitle}
            </h2>
            <p className="text-sm sm:text-base text-foreground/70 max-w-2xl mx-auto mb-8">
              Clients across Delhi NCR, Chandigarh, Jaipur and North India approach
              Judicium Arbitration on matters such as these. If your question is
              below, our {practiceArea.shortTitle.toLowerCase()} counsel can help.
            </p>
            <ul className="flex flex-wrap justify-center gap-2.5">
              {practiceArea.keywords.map((kw, i) => (
                <li
                  key={i}
                  className="px-4 py-2 bg-bg-alt-dark border border-gold-primary/20 rounded-full text-xs sm:text-sm text-foreground/75 capitalize"
                >
                  {kw}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-foreground/60">
              Not seeing your exact issue?{" "}
              <Link href="/contact" className="text-gold-primary hover:underline font-semibold">
                Describe your dispute
              </Link>{" "}
              and we&apos;ll tell you how {practiceArea.shortTitle} law applies.
            </p>
          </div>
        </Section>
      )}

      {/* Related Insights (if relevant articles exist) */}
      {relatedInsights.length > 0 && (
        <Section variant="dark">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10 sm:mb-12">
              <div className="inline-block px-4 py-2 bg-gold-primary/10 border border-gold-primary/20 rounded-full mb-4">
                <span className="text-gold-secondary text-sm font-semibold uppercase tracking-wider">
                  From Our Insights
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gold-primary">
                Related Articles &amp; Legal Insights
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
              {relatedInsights.map((article) => (
                <Link
                  key={article.slug}
                  href={`/insights/${article.slug}`}
                  className="group block bg-linear-to-br from-bg-alt-dark to-bg-dark p-6 rounded-xl border border-gold-primary/20 hover:border-gold-primary/50 transition-all duration-300 hover:-translate-y-1"
                >
                  <span className="text-xs font-semibold uppercase tracking-wider text-gold-secondary">
                    {article.category}
                  </span>
                  <h3 className="mt-3 text-white/90 group-hover:text-gold-primary font-semibold text-base leading-snug transition-colors">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-sm text-white/55 line-clamp-3 leading-relaxed">
                    {article.subtitle}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-gold-primary">
                    Read article
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </Link>
              ))}
            </div>

            <div className="text-center mt-8">
              <Link href="/insights" className="text-gold-primary hover:underline font-semibold text-sm">
                View all legal insights →
              </Link>
            </div>
          </div>
        </Section>
      )}

      {/* This practice, city by city — internal links to local landing pages */}
      {practiceCities.length > 0 && (
        <Section variant="dark">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10 sm:mb-12">
              <div className="inline-block px-4 py-2 bg-gold-primary/10 border border-gold-primary/20 rounded-full mb-4">
                <span className="text-gold-secondary text-sm font-semibold uppercase tracking-wider">
                  Near You
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gold-primary">
                {practiceArea.shortTitle} lawyers, city by city
              </h2>
              <p className="mt-3 text-sm sm:text-base text-foreground/70 max-w-2xl mx-auto">
                Choose your city for local courts, forums and {practiceArea.shortTitle.toLowerCase()} FAQs specific to that jurisdiction.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {practiceCities.map((office) => (
                <Link
                  key={office.slug}
                  href={`/locations/${office.slug}/${slug}`}
                  className="group flex items-center gap-3 p-4 bg-bg-alt-dark border border-gold-primary/20 rounded-xl hover:border-gold-primary/50 hover:-translate-y-0.5 transition-all"
                >
                  <LawIcons.Location className="w-5 h-5 text-gold-primary/70 group-hover:text-gold-primary transition-colors shrink-0" />
                  <span className="text-sm sm:text-base text-white/85 group-hover:text-gold-primary transition-colors leading-tight">
                    {practiceArea.shortTitle} in {office.city}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* Related Practice Areas */}
      <Section>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <div className="inline-block px-4 py-2 bg-gold-primary/10 border border-gold-primary/20 rounded-full mb-4">
              <span className="text-gold-secondary text-sm font-semibold uppercase tracking-wider">
                Explore More
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gold-primary">
              Related Practice Areas
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {getRelatedPracticeAreas(slug, 5).map((related) => (
              <Link
                key={related.slug}
                href={`/practice-areas/${related.slug}`}
                className="group block relative bg-bg-alt-dark p-6 rounded-xl border border-gold-primary/20 hover:border-gold-primary/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-gold-primary/10"
              >
                <div className="absolute inset-0 bg-linear-to-br from-gold-primary/0 to-gold-primary/0 group-hover:from-gold-primary/10 group-hover:to-transparent transition-all rounded-xl" />
                <div className="relative">
                  <div className="w-12 h-12 bg-gold-primary/10 border border-gold-primary/20 rounded-lg flex items-center justify-center group-hover:bg-gold-primary/20 group-hover:border-gold-primary/40 transition-all mb-4">
                    <span className="text-2xl">{related.icon}</span>
                  </div>
                  <h3 className="text-white/90 group-hover:text-gold-primary font-semibold text-sm transition-colors leading-tight mb-2">
                    {related.shortTitle}
                  </h3>
                  <p className="text-white/50 text-xs line-clamp-2">
                    {related.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <Section variant="gold">
        {/* Floating decorative icons */}
        <div className="absolute left-[5%] top-[25%] opacity-[0.12]">
          <LawIcons.Scales className="w-16 h-16 text-gold-primary" />
        </div>
        <div className="absolute right-[8%] bottom-[25%] opacity-[0.10]">
          <LawIcons.Handshake className="w-20 h-20 text-gold-primary" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="relative">
            <div className="absolute inset-0 bg-linear-to-r from-gold-primary/30 via-gold-primary/20 to-gold-secondary/30 rounded-3xl blur-xl"></div>
            <div className="relative bg-linear-to-r from-gold-primary/20 to-gold-secondary/20 p-8 sm:p-10 md:p-12 rounded-3xl border border-gold-primary/40 overflow-hidden text-center">
              <div
                className="absolute inset-0 opacity-[0.04]"
                style={{
                  backgroundImage: "radial-gradient(circle at 1px 1px, #F0C246 1px, transparent 0)",
                  backgroundSize: "24px 24px",
                }}
              ></div>
              <div className="relative z-10">
                <div className="w-16 h-16 mx-auto mb-5 bg-linear-to-br from-gold-primary to-gold-secondary rounded-2xl flex items-center justify-center shadow-lg shadow-gold-primary/40">
                  <LawIcons.Handshake className="w-8 h-8 text-black" />
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
                  Need Expert <span className="text-gold-primary">Legal Assistance</span>?
                </h2>
                <p className="text-base sm:text-lg text-white/70 mb-6 sm:mb-8">
                  Our experienced team is ready to help you with your {practiceArea.shortTitle.toLowerCase()} matters.
                  Contact us today for a consultation.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button variant="primary" size="lg" href="/contact">
                    Schedule Consultation
                  </Button>
                  <Button variant="secondary" size="lg" href="/practice-areas">
                    View All Practice Areas
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
