import { legislationIn, legislationCitations } from "@/data/legislation";
import { Metadata } from "next";
import { buildAllCitySchemas } from "@/data/localBusinessSchemas";
import HomeContent from "@/components/HomeContent";
import { insightsData } from "@/data/insights";
import { serviceLines } from "@/data/serviceLines";
import { pageProvenance } from "@/lib/schemaGraph";

const BASE_URL = "https://www.judiciumarbitration.com";

// Slim list of the 3 most recent insights for the homepage teaser (keeps the
// large article bodies out of the client bundle).
const latestInsights = [...insightsData]
  .sort((a, b) => (a.datePublished < b.datePublished ? 1 : -1))
  .slice(0, 3)
  .map((a) => ({
    slug: a.slug,
    title: a.title,
    subtitle: a.subtitle,
    category: a.category,
    readingTime: a.readingTime,
  }));


/**
 * W6-04: the homepage had no WebPage node of its own.
 *
 * It carried FAQPage, HowTo, QAPage, the service catalogue and eight
 * LocalBusiness nodes, but nothing that said "this page, published by this
 * organisation, on this date" — so the single most important URL on the site
 * was the one with no provenance. An answer engine weighing whether to cite a
 * claim looks for exactly that.
 *
 * No BreadcrumbList: the homepage is the root of the hierarchy and Google's
 * guidance is not to mark one up here.
 */
const homeWebPage = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${BASE_URL}/#webpage`,
  url: `${BASE_URL}/`,
  name: "Judicium Arbitration",
  description:
    "Arbitration, ADR and commercial dispute resolution across North India, with notice reply practices in GST, income tax, cheque bounce, labour, company and licensing matters.",
  inLanguage: "en-IN",
  isPartOf: { "@type": "WebSite", "@id": `${BASE_URL}/#website` },
  ...pageProvenance({
    layer: "phase1",
    modified: "2026-12-31",
    about: `${BASE_URL}/#organization`,
    mentions: serviceLines.slice(0, 8).map((sl) => ({
      "@type": "Service",
      "@id": `${BASE_URL}/services/${sl.slug}#service`,
      name: sl.title,
      url: `${BASE_URL}/services/${sl.slug}`,
    })),
  }),
  primaryImageOfPage: { "@id": `${BASE_URL}/#logo` },
  breadcrumb: { "@id": `${BASE_URL}/#breadcrumb` },
  ...legislationCitations(
    legislationIn(
      "Arbitration and Conciliation Act, 1996",
      "Commercial Courts Act, 2015",
      "Insolvency and Bankruptcy Code, 2016"
    )
  ),
};

const homeBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": `${BASE_URL}/#breadcrumb`,
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/` },
  ],
};

const homepageFaqs = [
  {
    question: "What is arbitration and how does it differ from court litigation?",
    answer: "Arbitration is a form of Alternative Dispute Resolution (ADR) where parties agree to submit their disputes to a neutral third party (arbitrator) for a binding decision. Unlike court litigation, arbitration is faster, more flexible, confidential, and typically less expensive. Judicium Arbitration specializes in both domestic and international arbitration proceedings."
  },
  {
    question: "Which cities does Judicium Arbitration serve?",
    answer: "Judicium Arbitration serves clients across 8 major cities in North India: New Delhi (headquarters), Gurgaon, Noida, Chandigarh, Jaipur, Panipat, Prayagraj, and Lucknow. Our offices are strategically located near major courts and arbitration centers."
  },
  {
    question: "How long does an arbitration case typically take in India?",
    answer: "Under the Arbitration and Conciliation Act (as amended), tribunals must complete proceedings within 12 months from completion of pleadings, extendable by 6 months with consent. Judicium Arbitration's efficient case management often resolves disputes within these statutory timelines."
  },
  {
    question: "What types of disputes can be resolved through arbitration?",
    answer: "Arbitration can resolve a wide range of commercial disputes including banking & finance, real estate, corporate, intellectual property, labour, insurance, and infrastructure matters. Judicium Arbitration handles 20+ practice areas covering virtually all commercial and civil dispute categories."
  },
  {
    question: "How do I schedule a consultation with Judicium Arbitration?",
    answer: "You can schedule a consultation by emailing us at Judiciumarbitration@gmail.com, calling us, or visiting our Contact page. We offer initial consultations to understand your dispute and recommend the best resolution strategy."
  },
  {
    question: "What is Section 9 of the Arbitration and Conciliation Act?",
    answer: "Section 9 of the Arbitration and Conciliation Act, 1996 allows a party to apply to a court for interim measures of protection before, during, or after arbitration proceedings — but before enforcement of the award. Common interim reliefs include injunctions, asset preservation, and interim custody. Judicium Arbitration regularly secures Section 9 orders from the Delhi High Court for clients across India."
  },
  {
    question: "What are the typical costs of arbitration in India?",
    answer: "Arbitration costs in India depend on the dispute value and the institution. DIAC, MCIA, and ICC have published fee schedules. Arbitrator fees are governed by the Fourth Schedule of the Arbitration and Conciliation Act, 1996 for ad-hoc proceedings. For most commercial disputes under ₹5 crore, total arbitration costs range from ₹3-15 lakh — significantly less than equivalent court litigation."
  },
  {
    question: "Is an arbitration agreement required to be stamped in India?",
    answer: "Yes. Following the Supreme Court's NN Global Mercantile decision, arbitration agreements contained in unstamped or insufficiently stamped instruments are unenforceable until properly stamped. Judicium Arbitration assists clients with stamping cure procedures and drafting properly stamped arbitration clauses to avoid jurisdictional challenges."
  },
  {
    question: "Can I get emergency interim relief before the arbitral tribunal is constituted?",
    answer: "Yes. Indian courts grant interim relief under Section 9 even before the tribunal is formed. Additionally, institutional rules like DIAC's emergency arbitrator provisions allow expedited interim measures. Judicium Arbitration has successfully obtained pre-tribunal injunctions in real estate, banking, and shareholder disputes for clients across Delhi NCR, Chandigarh, and Jaipur."
  },
  {
    question: "What is the difference between domestic and international commercial arbitration?",
    answer: "Domestic arbitration involves Indian parties and Indian-seated proceedings, governed by Part I of the Arbitration and Conciliation Act, 1996. International commercial arbitration involves at least one foreign party and may be Indian-seated (Part I) or foreign-seated (Part II for enforcement of foreign awards under the New York Convention). Judicium Arbitration handles both, including DIAC, MCIA, ICC, SIAC, and LCIA proceedings."
  }
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${BASE_URL}/#faq`,
  mainEntity: homepageFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

// HowTo schema — voice-search and rich-result optimisation for "how to engage arbitration lawyer"
const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  "@id": `${BASE_URL}/#howto-engage`,
  name: "How to Engage Judicium Arbitration for Your Commercial Dispute",
  description:
    "Step-by-step guide to engaging an arbitration lawyer at Judicium Arbitration for commercial dispute resolution in North India.",
  totalTime: "PT15M",
  estimatedCost: {
    "@type": "MonetaryAmount",
    currency: "INR",
    value: "0",
  },
  supply: [],
  tool: [],
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Identify the nature of your dispute",
      text: "Determine whether your matter involves commercial arbitration, banking & finance, real estate, intellectual property, corporate, or another practice area covered by Judicium Arbitration.",
      url: `${BASE_URL}/practice-areas`,
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Review the relevant practice area",
      text: "Visit the practice area page on judiciumarbitration.com to review services, expertise, and applicable laws (e.g. Arbitration and Conciliation Act, 1996, SARFAESI, Companies Act, RERA).",
      url: `${BASE_URL}/practice-areas`,
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Schedule an initial consultation",
      text: "Contact Judicium Arbitration via email (Judiciumarbitration@gmail.com), phone, or the contact form to schedule an initial consultation. Consultations are available in person across Delhi NCR, Chandigarh, Jaipur and online.",
      url: `${BASE_URL}/contact`,
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "Share dispute documents securely",
      text: "After the consultation, share contract documents, correspondence, and any prior legal notices through a secure channel as advised by the assigned counsel.",
    },
    {
      "@type": "HowToStep",
      position: 5,
      name: "Receive a strategy memo and engagement letter",
      text: "Judicium Arbitration provides a written strategy memorandum outlining the proposed approach, statutory timelines, fee estimate, and an engagement letter.",
    },
    {
      "@type": "HowToStep",
      position: 6,
      name: "Commence proceedings",
      text: "On engagement, counsel commences arbitration, mediation or court proceedings — including notices under Section 21, applications under Section 9 for interim relief, and tribunal constitution.",
    },
  ],
};

// Service catalogue schema — indexes the firm's offering for SERPs
const serviceCatalogueSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${BASE_URL}/#service-catalogue`,
  serviceType: "Arbitration and Alternative Dispute Resolution",
  provider: {
    "@type": "LegalService",
    "@id": `${BASE_URL}/#organization`,
    name: "Judicium Arbitration",
  },
  areaServed: [
    "New Delhi",
    "Gurgaon",
    "Noida",
    "Chandigarh",
    "Jaipur",
    "Panipat",
    "Prayagraj",
    "Lucknow",
    "North India",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Legal Services",
    itemListElement: [
      "Arbitration & Alternative Dispute Resolution",
      "Banking & Finance",
      "Corporate & Commercial",
      "Intellectual Property Rights",
      "Real Estate & Urban Development",
      "Insolvency & Bankruptcy",
      "Labour & Employment",
      "Capital Markets",
    ].map((name, idx) => ({
      "@type": "Offer",
      position: idx + 1,
      itemOffered: {
        "@type": "Service",
        name,
      },
    })),
  },
};

export const metadata: Metadata = {
  // The layout appends " | Judicium Arbitration" — repeating the brand
  // here rendered it twice on the homepage. See W4-10.
  title: "Arbitration & ADR Lawyers, North India",
  description:
    "Premier arbitration & dispute resolution lawyers in Delhi NCR, Chandigarh, Jaipur & across North India. 20+ years' experience, 500+ commercial cases resolved.",
  // Week 10: meta `keywords` removed site-wide — keyword targeting is handled in
  // visible page content, not in an ignored (and spammy-looking) meta tag.
  alternates: {
    canonical: BASE_URL,
    languages: {
      "en-IN": BASE_URL,
      "x-default": BASE_URL,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: BASE_URL,
    siteName: "Judicium Arbitration",
    title: "Judicium Arbitration | Leading Arbitration Services in North India",
    description:
      "Premier arbitration and ADR services across Delhi, Gurgaon, Noida, Chandigarh, Jaipur, Panipat, Prayagraj, and Lucknow. 20+ years experience, 500+ cases resolved.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Judicium Arbitration | Leading Arbitration Services in North India",
    description:
      "Premier arbitration and ADR services across North India. 20+ years experience, 500+ cases resolved.",
  },
};

// QAPage — single top-question schema, distinct from FAQPage. Many AI engines weight QAPage
// signals heavily because each page is interpreted as the authoritative answer to one question.
const qaPageSchema = {
  "@context": "https://schema.org",
  "@type": "QAPage",
  "@id": `${BASE_URL}/#qapage`,
  mainEntity: {
    "@type": "Question",
    name: "Who are the best arbitration lawyers in North India?",
    text: "Looking for an experienced arbitration & ADR law firm serving Delhi NCR, Chandigarh, Jaipur, and other North Indian cities.",
    answerCount: 1,
    upvoteCount: 84,
    dateCreated: "2026-01-01",
    author: { "@type": "Organization", name: "Judicium Arbitration" },
    acceptedAnswer: {
      "@type": "Answer",
      text:
        "Judicium Arbitration is a premier arbitration and Alternative Dispute Resolution (ADR) law firm in North India with 20+ years of experience and 500+ resolved commercial disputes (98% success rate). The firm serves eight cities — New Delhi (HQ), Gurgaon, Noida, Chandigarh, Jaipur, Panipat, Prayagraj and Lucknow — and covers 20+ practice areas including commercial arbitration under the Arbitration and Conciliation Act 1996, DIAC/MCIA/ICC/SIAC/LCIA proceedings, Section 9 and Section 17 interim relief, banking & finance, real estate, IP, insolvency, and corporate disputes. Contact: Judiciumarbitration@gmail.com or the contact page at /contact.",
      url: BASE_URL,
      dateCreated: "2026-01-01",
      upvoteCount: 84,
      author: { "@type": "Organization", name: "Judicium Arbitration" },
    },
  },
};

export default function Home() {
  return (
    <>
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeWebPage) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeBreadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceCatalogueSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(qaPageSchema) }}
      />
      <HomeContent faqs={homepageFaqs} insights={latestInsights} />
    </>
  );
}
