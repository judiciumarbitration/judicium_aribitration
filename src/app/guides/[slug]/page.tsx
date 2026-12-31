import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Section from "@/components/Section";
import Button from "@/components/Button";
import Breadcrumbs from "@/components/Breadcrumbs";
import {
  getGuideBySlug,
  getAllGuideSlugs,
  getRelatedGuides,
  Guide,
} from "@/data/guides";
import { getServiceLineBySlug } from "@/data/serviceLines";
import { getPracticeAreaBySlug } from "@/data/practiceAreas";
import { noticeTypes } from "@/data/noticeTypes";
import { getFormatBySlug } from "@/data/formatTemplates";
import { subServices } from "@/data/subServices";
import { pageProvenance } from "@/lib/schemaGraph";
import { legislationIn, legislationCitations } from "@/data/legislation";
import { TEL_LINK, WHATSAPP_LINK, whatsappAbout } from "@/data/contactInfo";

const BASE_URL = "https://www.judiciumarbitration.com";

interface PageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Information and guide page — /guides/[slug].
 *
 * The plan's spec for this page type: 1,000–1,800 words of evergreen
 * reference material, structured as Article + HowTo + FAQPage, and "built to
 * be the page people save and share, and the page other sites link to".
 *
 * Two things make this layer different from everything built so far.
 *
 * It is the first layer built with the AEO work already in it rather than
 * retrofitted. Provenance, `about`, `citation` to the statute entities and a
 * HowTo derived from the actual steps are present from the first render.
 *
 * And the call to action is deliberately restrained — one, at the end. The
 * plan is explicit that "someone reading how gratuity is calculated is not
 * ready to instruct, and pushing them is counterproductive. The job of these
 * pages is to be useful, rank, earn links, and hand the reader on when they
 * are ready."
 */

export async function generateStaticParams() {
  return getAllGuideSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuideBySlug(slug);
  if (!g) return { title: "Guide Not Found" };

  const pageUrl = `${BASE_URL}/guides/${g.slug}`;
  return {
    // Root layout appends " | Judicium Arbitration".
    title: g.seoTitle,
    description: g.metaDescription,
    keywords: g.keywords,
    alternates: {
      canonical: pageUrl,
      languages: { "en-IN": pageUrl, "x-default": pageUrl },
    },
    openGraph: {
      title: g.title,
      description: g.metaDescription,
      type: "article",
      locale: "en_IN",
      siteName: "Judicium Arbitration",
      url: pageUrl,
    },
    twitter: {
      card: "summary_large_image",
      title: g.title,
      description: g.metaDescription,
    },
  };
}

function buildSchemas(g: Guide) {
  const pageUrl = `${BASE_URL}/guides/${g.slug}`;
  const laws = legislationIn(g.statutes, g.intro.join(" "));

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${pageUrl}#article`,
    headline: g.title,
    description: g.metaDescription,
    url: pageUrl,
    inLanguage: "en-IN",
    articleSection: "Legal guides",
    author: {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      name: "Judicium Arbitration",
    },
    publisher: { "@id": `${BASE_URL}/#organization` },
    datePublished: "2026-12-09",
    dateModified: "2026-12-09",
    isPartOf: { "@type": "WebSite", "@id": `${BASE_URL}/#website` },
    ...legislationCitations(laws),
  };

  // The steps are the guide's actual procedure, so the HowTo is a description
  // of the page rather than a parallel structure invented for the markup.
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": `${pageUrl}#howto`,
    name: g.h1,
    description: g.standfirst,
    inLanguage: "en-IN",
    step: g.steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.title,
      text: s.detail,
      url: `${pageUrl}#step-${i + 1}`,
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    mainEntity: g.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${BASE_URL}/guides` },
      { "@type": "ListItem", position: 3, name: g.shortTitle, item: pageUrl },
    ],
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: g.title,
    inLanguage: "en-IN",
    isPartOf: { "@type": "WebSite", "@id": `${BASE_URL}/#website` },
    /**
     * W6-04: the HowTo and the firm, as `mentions`.
     *
     * Each guide carries a HowTo node describing the procedure it sets out.
     * Naming it here, alongside the organisation, means the graph states the
     * relationship the page is built around rather than leaving a reader of
     * the markup to infer it.
     */
    ...pageProvenance({
      layer: "week4",
      about: `${pageUrl}#article`,
      mentions: [
        { "@type": "HowTo", "@id": `${pageUrl}#howto`, name: g.title },
        {
          "@type": "LegalService",
          "@id": `${BASE_URL}/#organization`,
          name: "Judicium Arbitration",
        },
      ],
    }),
    breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    mainEntity: { "@id": `${pageUrl}#howto` },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", ".guide-standfirst", ".guide-intro"],
    },
  };

  return [articleSchema, howToSchema, faqSchema, breadcrumbSchema, webPageSchema];
}

function Heading({
  eyebrow,
  children,
  id,
}: {
  eyebrow?: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <div className="mb-7" id={id}>
      {eyebrow && (
        <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-secondary/70 mb-2">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-gold-primary tracking-tight">
        {children}
      </h2>
      <div className="mt-4 h-px w-24 bg-linear-to-r from-gold-primary to-transparent" />
    </div>
  );
}

export default async function GuidePage({ params }: PageProps) {
  const { slug } = await params;
  const g = getGuideBySlug(slug);
  if (!g) notFound();

  const schemas = buildSchemas(g);
  const related = getRelatedGuides(g.slug);
  const service = g.serviceSlug ? getServiceLineBySlug(g.serviceSlug) : undefined;
  const practice = g.practiceSlug ? getPracticeAreaBySlug(g.practiceSlug) : undefined;

  const notices = (g.relatedNotices ?? [])
    .map((slugName) => noticeTypes.find((n) => n.slug === slugName))
    .filter(Boolean);
  const formats = (g.relatedFormats ?? [])
    .map((s) => getFormatBySlug(s))
    .filter(Boolean);
  const subs = (g.relatedSubServices ?? [])
    .map((slugName) => subServices.find((x) => x.slug === slugName))
    .filter(Boolean);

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
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_80%_at_50%_-20%,rgba(240,194,70,0.12),transparent_60%)]" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Guides", href: "/guides" },
                { label: g.shortTitle },
              ]}
            />
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold-primary/10 border border-gold-primary/30 rounded-full mb-5">
            <span aria-hidden>{g.icon}</span>
            <span className="text-gold-secondary text-xs font-semibold uppercase tracking-widest">
              Guide
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-white tracking-tight leading-[1.1] mb-5">
            {g.h1}
          </h1>

          <p className="guide-standfirst text-lg text-gold-secondary/90 leading-relaxed mb-7">
            {g.standfirst}
          </p>

          <div className="guide-intro space-y-4">
            {g.intro.map((pgh, i) => (
              <p key={i} className="text-base text-foreground/75 leading-relaxed">
                {pgh}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Who this is for */}
      <Section>
        <div className="max-w-4xl mx-auto">
          <Heading eyebrow="Who this is for">Is this guide for you?</Heading>
          <ul className="space-y-3">
            {g.whoThisIsFor.map((w) => (
              <li key={w} className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold-primary shrink-0" />
                <span className="text-foreground/80">{w}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* The process */}
      <Section variant="gradient">
        <div className="max-w-4xl mx-auto">
          <Heading eyebrow="Step by step">The process</Heading>
          <ol className="space-y-7">
            {g.steps.map((s, i) => (
              <li key={s.title} id={`step-${i + 1}`} className="flex gap-5">
                <span className="shrink-0 flex items-center justify-center w-9 h-9 rounded-full border border-gold-primary/40 bg-gold-primary/10 font-display text-base font-semibold text-gold-primary">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-white font-semibold text-lg leading-snug mb-1.5">
                    {s.title}
                  </h3>
                  <p className="text-foreground/75 leading-relaxed">{s.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Timeline */}
      {g.timeline && g.timeline.length > 0 && (
        <Section>
          <div className="max-w-4xl mx-auto">
            <Heading eyebrow="Deadlines">The timeline</Heading>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[34rem]">
                <thead>
                  <tr className="border-b border-gold-primary/25">
                    <th className="py-3 pr-4 text-xs uppercase tracking-wider text-gold-secondary font-semibold">
                      Stage
                    </th>
                    <th className="py-3 pr-4 text-xs uppercase tracking-wider text-gold-secondary font-semibold">
                      When
                    </th>
                    <th className="py-3 text-xs uppercase tracking-wider text-gold-secondary font-semibold">
                      Note
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {g.timeline.map((t) => (
                    <tr key={t.stage} className="border-b border-white/5 align-top">
                      <td className="py-3.5 pr-4 text-sm text-white font-medium">
                        {t.stage}
                      </td>
                      <td className="py-3.5 pr-4 text-sm text-gold-primary/90 whitespace-nowrap">
                        {t.when}
                      </td>
                      <td className="py-3.5 text-sm text-foreground/70">{t.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Section>
      )}

      {/* Checklist */}
      {g.checklist && g.checklist.length > 0 && (
        <Section variant="gradient">
          <div className="max-w-4xl mx-auto">
            <Heading eyebrow="Checklist">What you need</Heading>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {g.checklist.map((c) => (
                <div
                  key={c.group}
                  className="rounded-xl border border-gold-primary/20 bg-gold-primary/5 p-5"
                >
                  <h3 className="text-gold-primary font-semibold text-sm uppercase tracking-wider mb-4">
                    {c.group}
                  </h3>
                  <ul className="space-y-2.5">
                    {c.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-1.5 text-gold-primary/70 text-xs">✓</span>
                        <span className="text-sm text-foreground/80 leading-relaxed">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* Mistakes */}
      <Section>
        <div className="max-w-4xl mx-auto">
          <Heading eyebrow="What goes wrong">Common mistakes</Heading>
          <ul className="space-y-4">
            {g.mistakes.map((m) => (
              <li
                key={m}
                className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-white/[0.02] p-4"
              >
                <span className="mt-0.5 text-gold-primary/80 shrink-0">✕</span>
                <span className="text-foreground/80 leading-relaxed">{m}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Law */}
      <Section variant="gradient">
        <div className="max-w-4xl mx-auto">
          <Heading eyebrow="Governing law">The statutes this sits under</Heading>
          <div className="flex flex-wrap gap-2.5">
            {g.statutes.map((st) => (
              <span
                key={st}
                className="inline-block px-4 py-2 rounded-lg border border-gold-primary/25 bg-gold-primary/5 text-sm text-foreground/80"
              >
                {st}
              </span>
            ))}
          </div>
        </div>
      </Section>

      {/* FAQs */}
      <Section>
        <div className="max-w-4xl mx-auto">
          <Heading eyebrow="FAQs">Questions people ask</Heading>
          <div className="space-y-5">
            {g.faqs.map((f) => (
              <div
                key={f.question}
                className="rounded-xl border border-gold-primary/20 bg-gold-primary/[0.04] p-5 sm:p-6"
              >
                <h3 className="text-white font-semibold mb-2.5 leading-snug">
                  {f.question}
                </h3>
                <p className="text-foreground/75 leading-relaxed text-[15px]">
                  {f.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Where to go next */}
      <Section variant="gradient">
        <div className="max-w-5xl mx-auto">
          <Heading eyebrow="Related">Where to go from here</Heading>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-7">
            {(service || practice) && (
              <div>
                <h3 className="text-xs uppercase tracking-wider text-gold-secondary font-semibold mb-3">
                  If you want this handled
                </h3>
                <Link
                  href={
                    service
                      ? `/services/${service.slug}`
                      : `/practice-areas/${practice!.slug}`
                  }
                  className="text-foreground/80 hover:text-gold-primary transition-colors"
                >
                  {service ? service.title : practice!.title} →
                </Link>
              </div>
            )}

            {notices.length > 0 && (
              <div>
                <h3 className="text-xs uppercase tracking-wider text-gold-secondary font-semibold mb-3">
                  The notices themselves
                </h3>
                <ul className="space-y-2">
                  {notices.map((n) => (
                    <li key={n!.slug}>
                      <Link
                        href={`/services/${n!.parentSlug}/${n!.slug}`}
                        className="text-sm text-foreground/75 hover:text-gold-primary transition-colors"
                      >
                        {n!.shortTitle ?? n!.title} →
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {formats.length > 0 && (
              <div>
                <h3 className="text-xs uppercase tracking-wider text-gold-secondary font-semibold mb-3">
                  Formats and templates
                </h3>
                <ul className="space-y-2">
                  {formats.map((f) => (
                    <li key={f!.slug}>
                      <Link
                        href={`/formats/${f!.slug}`}
                        className="text-sm text-foreground/75 hover:text-gold-primary transition-colors"
                      >
                        {f!.shortTitle ?? f!.title} →
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {subs.length > 0 && (
              <div>
                <h3 className="text-xs uppercase tracking-wider text-gold-secondary font-semibold mb-3">
                  Specific services
                </h3>
                <ul className="space-y-2">
                  {subs.map((s) => (
                    <li key={s!.slug}>
                      <Link
                        href={`/services/${s!.parentSlug}/${s!.slug}`}
                        className="text-sm text-foreground/75 hover:text-gold-primary transition-colors"
                      >
                        {s!.shortTitle ?? s!.title} →
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {related.length > 0 && (
              <div>
                <h3 className="text-xs uppercase tracking-wider text-gold-secondary font-semibold mb-3">
                  Other guides
                </h3>
                <ul className="space-y-2">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link
                        href={`/guides/${r.slug}`}
                        className="text-sm text-foreground/75 hover:text-gold-primary transition-colors"
                      >
                        {r.shortTitle} →
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </Section>

      {/* A single, light call to action.

          The plan is explicit that informational pages carry "a lighter touch
          — a single contextual call to action tied to the subject of the
          page". Someone reading a reference guide is not ready to instruct,
          and the job of this page is to be useful first. */}
      <Section variant="gold">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-bg-dark mb-3">
            If this has become urgent
          </h2>
          <p className="text-bg-dark/80 mb-7 leading-relaxed">
            Guides answer the general position. If you are holding a document
            with a date on it, the specific facts matter — speak to someone who
            handles these matters.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button href="/contact">Speak to an advocate</Button>
            <Button href={TEL_LINK} variant="outline">
              Call this office
            </Button>
            <Button href={whatsappAbout(`${g.title}`, { askForDocument: false })} variant="outline">
              WhatsApp
            </Button>
          </div>
        </div>
      </Section>
    </main>
  );
}
