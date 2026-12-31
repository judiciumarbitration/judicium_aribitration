import { legislationIn, legislationCitations } from "@/data/legislation";
import { Metadata } from "next";
import { pageProvenance, placeRef } from "@/lib/schemaGraph";
import { buildAllCitySchemas } from "@/data/localBusinessSchemas";
import Link from "next/link";
import Section from "@/components/Section";
import { LawIcons } from "@/components/Icons";
import { cityOffices } from "@/data/localBusinessSchemas";

const BASE_URL = "https://www.judiciumarbitration.com";

export const metadata: Metadata = {
    // The root layout appends " | Judicium Arbitration". Writing the
    // brand here too rendered it twice - see W4-10.
  title: "Our Offices Across North India",
  description:
    "Arbitration lawyers across 8 cities: New Delhi, Gurgaon, Noida, Chandigarh, Jaipur, Panipat, Prayagraj, Lucknow. Addresses, courts covered, booking.",
  // Week 10: meta keywords removed — targeting handled in visible content.
  alternates: {
    canonical: `${BASE_URL}/locations`,
    languages: {
      "en-IN": `${BASE_URL}/locations`,
      "x-default": `${BASE_URL}/locations`,
    },
  },
  openGraph: {
    title: "Our Locations | Judicium Arbitration",
    description:
      "8 offices across North India — Delhi (HQ), Gurgaon, Noida, Chandigarh, Jaipur, Panipat, Prayagraj, Lucknow.",
    type: "website",
    locale: "en_IN",
    siteName: "Judicium Arbitration",
    url: `${BASE_URL}/locations`,
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Locations | Judicium Arbitration",
    description: "8 offices across North India serving arbitration & ADR.",
  },
};

const locationsCollectionPage = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${BASE_URL}/locations#collectionpage`,
  url: `${BASE_URL}/locations`,
  name: "Our Locations | Judicium Arbitration",
  description:
    "Judicium Arbitration offices across 8 North Indian cities — addresses, hours, and consultation booking for each.",
  inLanguage: "en-IN",
  isPartOf: { "@type": "WebSite", "@id": `${BASE_URL}/#website` },
  ...pageProvenance({
    layer: "phase1",
    modified: "2026-12-31",
    mentions: cityOffices.map((o) => placeRef(o.slug, o.city)),
  }),
  ...legislationCitations(
    legislationIn(
      "Arbitration and Conciliation Act, 1996",
      "Negotiable Instruments Act, 1881",
      "Central Goods and Services Tax Act, 2017",
      "Income Tax Act, 1961",
      "Companies Act, 2013"
    )
  ),
  about: { "@type": "LegalService", "@id": `${BASE_URL}/#organization` },
};

const locationsItemList = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": `${BASE_URL}/locations#itemlist`,
  name: "Judicium Arbitration — Office Locations",
  numberOfItems: cityOffices.length,
  itemListOrder: "https://schema.org/ItemListOrderAscending",
  itemListElement: cityOffices.map((o, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    name: `Judicium Arbitration — ${o.city}`,
    url: `${BASE_URL}/locations/${o.slug}`,
    description: `${o.streetAddress}, ${o.city} ${o.postalCode}, ${o.region}`,
  })),
};

const locationsBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": `${BASE_URL}/locations#breadcrumb`,
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
    {
      "@type": "ListItem",
      position: 2,
      name: "Locations",
      item: `${BASE_URL}/locations`,
    },
  ],
};

/**
 * W6-02: the jurisdiction questions, as FAQPage.
 *
 * "Do I need a lawyer in my own city" is asked constantly and answered badly
 * everywhere, because the honest answer — usually not, and here is the rule
 * that decides it — argues against the firm nearest the person asking. It is
 * the strongest citation surface this hub has.
 */
const LOCATION_QA: { question: string; answer: string }[] = [
  {
    question: "Do I need a lawyer in my own city?",
    answer: "Usually not. The forum is fixed by the matter rather than by where you live. An arbitration is supervised by the High Court of the seat named in your contract; a cheque bounce complaint lies where the payee's bank branch that returned the cheque is situated; GST and income tax proceedings run electronically. Employment and municipal matters are the genuine exceptions, because they are decided by the authority for the workplace or the premises.",
  },
  {
    question: "Which High Court supervises my arbitration?",
    answer: "The High Court having jurisdiction over the seat of arbitration named in the agreement. The seat, not the venue of hearings and not the address of either party, determines which court hears a Section 9 application for interim relief, a Section 11 appointment application, and a Section 34 challenge to the award. Where the clause names Delhi as the seat, the Delhi High Court supervises even if both parties are elsewhere.",
  },
  {
    question: "Where is a cheque bounce complaint filed?",
    answer: "Before the court within whose jurisdiction the branch of the payee's bank that returned the cheque is situated. Section 142(2) of the Negotiable Instruments Act was amended in 2015 to fix this, replacing the earlier position under which a complaint could be filed in several places. It is not decided by where the drawer lives or where the cheque changed hands.",
  },
  {
    question: "How many offices does Judicium Arbitration have?",
    answer: `${cityOffices.length} — New Delhi, which is the headquarters, together with Gurgaon, Noida, Chandigarh, Jaipur, Panipat, Prayagraj and Lucknow. The firm also acts regularly in a number of cities where it holds no premises, including Ghaziabad, Faridabad, Greater Noida, Sonipat, Meerut, Agra, Kanpur and Varanasi, and those are listed separately rather than presented as offices.`,
  },
  {
    question: "Can a notice reply be handled without meeting in person?",
    answer: "Yes, and most are. A GST, income tax or ROC reply is filed on the respective portal, so what the matter needs is the notice and the supporting records rather than attendance. Sending a photograph of the notice is normally enough to establish the deadline and what the reply will involve. A personal hearing, where one is fixed, is attended by the office nearest the authority concerned.",
  },
];

/**
 * W6-03: built from LOCATION_QA, which the page also renders.
 *
 * The first version of this (W6-02, earlier the same day) emitted the schema
 * and rendered nothing — the exact defect the audit then found on 48 other
 * pages. Google's structured data policy requires markup to describe content
 * visible on the page, so one array now feeds both and they cannot diverge.
 */
const locationsFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${BASE_URL}/locations#faq`,
  isPartOf: { "@type": "WebSite", "@id": `${BASE_URL}/#website` },
  ...pageProvenance({ layer: "week6" }),
  mainEntity: LOCATION_QA.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export default function LocationsPage() {
  return (
    <main className="min-h-screen pt-20 sm:pt-22 md:pt-24 bg-bg-dark">
      {/* The firm's eight offices. Emitted here rather than in the root
          layout, where they were duplicated onto all 268 pages — see W3-01. */}
      {buildAllCitySchemas().map((schema, idx) => (
        <script
          key={`office-${idx}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(locationsCollectionPage) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(locationsItemList) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(locationsBreadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(locationsFaq) }}
      />

      {/* Hero */}
      <section className="relative py-14 sm:py-16 lg:py-20 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_80%_at_50%_-20%,rgba(240,194,70,0.15),transparent_60%)]" />
        </div>
        <div className="absolute inset-0 opacity-[0.04]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, #F0C246 1px, transparent 0)`,
              backgroundSize: "32px 32px",
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 text-center">
          <nav className="mb-8 text-sm">
            <ol className="flex items-center justify-center gap-2 text-foreground/60">
              <li>
                <Link href="/" className="hover:text-gold-primary transition-colors">
                  Home
                </Link>
              </li>
              <li className="text-gold-primary/50">/</li>
              <li className="text-gold-primary">Locations</li>
            </ol>
          </nav>

          <div className="inline-flex items-center gap-2 px-5 py-2 bg-gold-primary/10 border border-gold-primary/30 rounded-full mb-6">
            <LawIcons.Location className="w-4 h-4 text-gold-primary" />
            <span className="text-gold-secondary text-sm font-semibold uppercase tracking-wider">
              Our Presence
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-5 text-gold-primary tracking-tight">
            Our Offices
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
            Eight offices across North India — serving arbitration, ADR and
            commercial dispute resolution from Delhi NCR to the Awadh region.
          </p>
        </div>
      </section>

      {/* Office grid */}
      <Section>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {cityOffices.map((o) => (
              <Link
                key={o.slug}
                href={`/locations/${o.slug}`}
                className="group relative bg-bg-alt-dark rounded-2xl border border-gold-primary/20 hover:border-gold-primary/50 transition-all duration-500 p-6 sm:p-7 overflow-hidden block hover:-translate-y-1"
              >
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-gold-primary/10 rounded-full blur-3xl group-hover:w-40 group-hover:h-40 transition-all duration-500" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-linear-to-br from-gold-primary to-gold-secondary rounded-xl flex items-center justify-center shadow-lg shadow-gold-primary/30">
                      <LawIcons.Landmark className="w-6 h-6 text-black" />
                    </div>
                    {o.isHeadquarters && (
                      <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-gold-primary bg-gold-primary/10 border border-gold-primary/30 rounded-full">
                        HQ
                      </span>
                    )}
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold text-white group-hover:text-gold-primary transition-colors mb-1">
                    {o.city}
                  </h2>
                  <p className="text-xs uppercase tracking-widest text-gold-secondary/70 mb-3">
                    {o.region}
                  </p>
                  <p className="text-sm text-white/65 leading-relaxed mb-4">
                    {o.streetAddress} · {o.postalCode}
                  </p>

                  {/* W6-02: the courts each office appears before were held in
                      `nearbyCourts` but never rendered on the hub. This is the
                      fact someone comparing offices actually wants, and it is
                      already verified data — no new claims. */}
                  <p className="text-[11px] uppercase tracking-widest text-gold-secondary/60 mb-1.5">
                    Appears before
                  </p>
                  <ul className="text-sm text-white/60 leading-relaxed mb-4 space-y-1">
                    {o.nearbyCourts.slice(0, 3).map((c) => (
                      <li key={c} className="flex gap-2">
                        <span className="text-gold-primary/60 shrink-0">·</span>
                        <span>{c}</span>
                      </li>
                    ))}
                    {o.nearbyCourts.length > 3 && (
                      <li className="text-white/40 pl-3.5">
                        and {o.nearbyCourts.length - 3} more
                      </li>
                    )}
                  </ul>

                  <div className="flex items-center gap-2 text-gold-primary">
                    <span className="text-sm font-semibold">View office</span>
                    <svg
                      className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      {/* W6-02: the hub was a grid of eight cards and nothing else — 231 words,
          the thinnest indexable page on the site. What it was missing is the
          question people actually arrive with: whether they need a lawyer in
          their own city at all. For most of these matters they do not, and the
          rule that decides it differs by matter type. */}
      <Section>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-gold-primary mb-5 tracking-tight">
            Which office should handle your matter
          </h2>
          <p className="text-base sm:text-lg text-foreground/80 leading-relaxed mb-4">
            Most people assume they need a lawyer in the city they live in. For
            almost everything on this site that is not how it works — the forum
            is fixed by the matter, not by the client&apos;s address, and
            instructing in the wrong city costs time rather than money.
          </p>
          <p className="text-base sm:text-lg text-foreground/80 leading-relaxed mb-8">
            These are the rules that decide it:
          </p>

          <div className="space-y-5">
            {[
              {
                head: "Arbitration — the seat in your contract decides",
                body: (
                  <>
                    The seat named in the arbitration clause fixes which High
                    Court supervises the reference. A Delhi-seated arbitration
                    is supervised by the Delhi High Court for Section 9 interim
                    relief, Section 11 appointments and Section 34 challenges
                    even where both parties sit in Jaipur. Read the clause
                    before deciding anything else.
                  </>
                ),
                href: "/practice-areas/arbitration-alternative-dispute-resolution",
                label: "Arbitration",
              },
              {
                head: "Cheque bounce — the payee's bank branch decides",
                body: (
                  <>
                    Since the 2015 amendment, Section 142(2) of the Negotiable
                    Instruments Act places the complaint before the court where
                    the branch of the payee&apos;s bank that returned the cheque
                    is situated. Not where the drawer lives, and not where the
                    cheque was handed over.
                  </>
                ),
                href: "/services/cheque-bounce-section-138",
                label: "Cheque bounce",
              },
              {
                head: "GST — your registration decides",
                body: (
                  <>
                    The proper officer is fixed by the GSTIN, and an appeal goes
                    to the appellate authority for that commissionerate. The
                    reply itself is filed on the portal, so the question is who
                    drafts it rather than who is nearest the office.
                  </>
                ),
                href: "/services/gst-notice-reply",
                label: "GST notices",
              },
              {
                head: "Income tax — faceless, so location is largely irrelevant",
                body: (
                  <>
                    Assessment and appeal are conducted without a physical
                    hearing in most cases. The jurisdictional assessing officer
                    follows the PAN, but since the proceedings run electronically
                    the city of the officer and the city of the client have
                    stopped mattering to either.
                  </>
                ),
                href: "/services/income-tax-notice-reply",
                label: "Income tax notices",
              },
              {
                head: "Company and ROC — the registered office decides",
                body: (
                  <>
                    The Registrar for the state of the registered office issues
                    the notice, and the NCLT bench for that state hears any
                    restoration or oppression proceeding. Moving the registered
                    office does not move a proceeding already begun.
                  </>
                ),
                href: "/services/company-registration-roc-compliance",
                label: "Company and ROC",
              },
              {
                head: "Employment and municipal — the workplace or the premises decides",
                body: (
                  <>
                    A labour dispute goes to the conciliation officer and labour
                    court for the place of employment. A trade licence, food
                    safety or pollution notice is decided by the authority for
                    the premises concerned. These two are genuinely local, and
                    they are the matters for which the nearest office is the
                    right office.
                  </>
                ),
                href: "/services/labour-court-employment-disputes",
                label: "Employment disputes",
              },
            ].map((r) => (
              <div
                key={r.head}
                className="bg-bg-alt-dark rounded-2xl border border-gold-primary/20 p-6 sm:p-7"
              >
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2.5">
                  {r.head}
                </h3>
                <p className="text-sm sm:text-base text-white/70 leading-relaxed mb-3">
                  {r.body}
                </p>
                <Link
                  href={r.href}
                  className="text-sm font-semibold text-gold-primary hover:text-gold-secondary transition-colors"
                >
                  {r.label} →
                </Link>
              </div>
            ))}
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold text-gold-primary mt-14 mb-5 tracking-tight">
            Cities we act in without an office
          </h2>
          <p className="text-base sm:text-lg text-foreground/80 leading-relaxed mb-4">
            The eight addresses above are the firm&apos;s own premises. The
            practice also acts regularly in Ghaziabad, Faridabad, Greater Noida,
            Sonipat, Karnal, Meerut, Agra, Kanpur, Varanasi, Jodhpur and Udaipur,
            where matters are conducted from the nearest office or filed
            electronically.
          </p>
          <p className="text-base sm:text-lg text-foreground/80 leading-relaxed">
            We list these separately and deliberately. A firm that claims an
            office in every city it appears in is easy to check and easy to
            disbelieve, and for notice work and faceless proceedings the address
            makes no difference to the outcome. Where a matter genuinely needs
            someone in the room, we say which office will attend.
          </p>

          {/* W6-03: LOCATION_QA rendered, so the FAQPage above describes
              content a reader can actually see. */}
          <h2 className="text-3xl sm:text-4xl font-bold text-gold-primary mt-14 mb-8 tracking-tight">
            Common questions
          </h2>
          <div className="divide-y divide-gold-primary/15 border-t border-gold-primary/15">
            {LOCATION_QA.map((f) => (
              <div key={f.question} className="py-6">
                <h3 className="text-lg sm:text-xl font-bold text-white mb-3 leading-snug">
                  {f.question}
                </h3>
                <p className="text-sm sm:text-base text-foreground/75 leading-relaxed">
                  {f.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </main>
  );
}
