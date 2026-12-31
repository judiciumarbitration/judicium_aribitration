import { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/Section";
import Breadcrumbs from "@/components/Breadcrumbs";
import DeadlineCalculator from "@/components/DeadlineCalculator";
import { deadlineRules } from "@/data/noticeDeadlines";
import { noticeTypes } from "@/data/noticeTypes";
import { getServiceLineBySlug } from "@/data/serviceLines";
import { pageProvenance } from "@/lib/schemaGraph";
import { legislationIn, legislationCitations } from "@/data/legislation";

const BASE_URL = "https://www.judiciumarbitration.com";
const PAGE = `${BASE_URL}/tools/notice-reply-deadline-calculator`;

/**
 * Reply-deadline calculator — the first of the two tools in the plan's
 * Month 3 allocation.
 *
 * The plan's note against tools is "attracts links and captures enquiries",
 * and of everything in the programme this is the clearest fit. The whole site
 * targets people holding a document with a date on it; this answers the first
 * question they have, before they have decided whether they need a lawyer.
 *
 * It is built on `noticeTypes.deadline`, which was written carefully in Week 1
 * — the tool restates the same rules in machine-readable form rather than
 * introducing a second, divergent source of truth.
 */

export const metadata: Metadata = {
  title: "Notice Reply Deadline Calculator",
  description:
    "Enter the date on your GST, income tax, cheque bounce or labour notice and see the reply deadline, what the statute fixes, and what your notice governs.",
  alternates: {
    canonical: PAGE,
    languages: { "en-IN": PAGE, "x-default": PAGE },
  },
  openGraph: {
    title: "Notice Reply Deadline Calculator | Judicium Arbitration",
    description:
      "How long you actually have to reply to a legal or tax notice in India — by notice type, from the date it was served.",
    type: "website",
    locale: "en_IN",
    siteName: "Judicium Arbitration",
    url: PAGE,
  },
};

/**
 * W6-03: the calculator's Q&A, declared once.
 *
 * These five answers existed only inside the FAQPage schema and were
 * rendered nowhere, so the markup described content no reader could see.
 * The array now feeds both the schema and the section at the foot of the
 * page.
 */
const CALC_QA: { question: string; answer: string }[] = [
  {
    question: "How long do I have to reply to a GST notice?",
    answer:
      "It depends on the notice. An ASMT-10 allows thirty days from service under the rules. A REG-17 cancellation notice allows seven working days. A DRC-01 states its own period, usually thirty days. The date on your notice governs in every case.",
  },
  {
    question: "Does the deadline run from the date on the notice or the date I received it?",
    answer:
      "From the date of service — when it reached you. Notices are frequently dated days before they are served, and using the printed date will give you less time than you actually have, or more than you think.",
  },
  {
    question: "What happens if I miss the deadline to reply?",
    answer:
      "The officer may proceed on the material already on record and pass an order without hearing you. Your remedy then becomes an appeal, which for GST requires a pre-deposit and must itself be filed within three months of the order.",
  },
  {
    question: "Are cheque bounce deadlines different?",
    answer:
      "Yes, and they are the strictest. Three periods run in sequence under Section 138 of the Negotiable Instruments Act, 1881: thirty days from the bank's return memo to issue the demand notice, fifteen days for the drawer to pay, then one month to file the complaint. Missing any of them extinguishes the right to prosecute on that dishonour.",
  },
  {
    question: "Is this calculator legal advice?",
    answer:
      "No. It sets out the general statutory periods and indicates which are fixed and which are set by the notice itself. The date on your notice governs, and the facts of a particular matter can change the position.",
  },
];

export default function DeadlineCalculatorPage() {
  const options = deadlineRules.map((r) => {
    const n = noticeTypes.find((x) => x.slug === r.slug);
    const svc = n ? getServiceLineBySlug(n.parentSlug) : undefined;
    return {
      slug: r.slug,
      label: n?.shortTitle ?? n?.title ?? r.slug,
      group: svc?.shortTitle ?? "Other",
    };
  });

  const laws = legislationIn(
    deadlineRules.map((r) => r.caveat),
    noticeTypes.map((n) => n.provision)
  );

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${PAGE}#app`,
    name: "Notice Reply Deadline Calculator",
    url: PAGE,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    browserRequirements: "Runs in any modern browser",
    inLanguage: "en-IN",
    description:
      "Calculates the reply deadline for Indian legal and tax notices from the date of service, distinguishing periods fixed by statute from periods set by the notice.",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    provider: { "@id": `${BASE_URL}/#organization` },
    featureList: deadlineRules.map((r) => {
      const n = noticeTypes.find((x) => x.slug === r.slug);
      return n?.title ?? r.slug;
    }),
  };

  const howTo = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": `${PAGE}#howto`,
    name: "How to work out your notice reply deadline",
    inLanguage: "en-IN",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Identify the notice",
        text: "Find the form number or section printed at the top of the document — DRC-01, ASMT-10, Section 148A(b), and so on. That is what determines the period.",
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Find the date of service",
        text: "The period runs from the date the notice was served on you, not the date printed on it and not the date you opened the portal.",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Check whether the period is fixed",
        text: "Some periods are fixed by statute and are the same for everyone. Others are set by the officer, and the date on your notice governs.",
      },
      {
        "@type": "HowToStep",
        position: 4,
        name: "Diarise the date, and act before it",
        text: "A reply filed in time costs nothing. An appeal against an order passed in your absence requires a pre-deposit.",
      },
    ],
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${PAGE}#faq`,
    mainEntity: CALC_QA.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${PAGE}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Tools", item: `${BASE_URL}/tools` },
      {
        "@type": "ListItem",
        position: 3,
        name: "Notice reply deadline calculator",
        item: PAGE,
      },
    ],
  };

  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${PAGE}#webpage`,
    url: PAGE,
    name: "Notice Reply Deadline Calculator",
    inLanguage: "en-IN",
    isPartOf: { "@type": "WebSite", "@id": `${BASE_URL}/#website` },
    ...pageProvenance({
      mentions: deadlineRules.map((r) => ({
        "@type": "Thing",
        name: r.startLabel,
      })),
      layer: "week5", about: `${PAGE}#app` }),
    ...legislationCitations(laws),
    breadcrumb: { "@id": `${PAGE}#breadcrumb` },
    mainEntity: { "@id": `${PAGE}#app` },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", ".tool-intro"],
    },
  };

  return (
    <main className="min-h-screen pt-20 sm:pt-22 md:pt-24 bg-bg-dark">
      {[appSchema, howTo, faq, breadcrumb, webPage].map((s, i) => (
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
                { label: "Deadline calculator" },
              ]}
            />
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold-primary/10 border border-gold-primary/30 rounded-full mb-5">
            <span className="text-gold-secondary text-xs font-semibold uppercase tracking-widest">
              Free tool
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-white tracking-tight leading-[1.1] mb-4">
            Notice Reply Deadline Calculator
          </h1>

          <p className="tool-intro text-base sm:text-lg text-foreground/75 leading-relaxed">
            Enter the date your notice was served and see the deadlines that
            follow from it — and, just as importantly, whether the period is
            fixed by statute or set by the notice itself.
          </p>
        </div>
      </section>

      <Section>
        <div className="max-w-4xl mx-auto">
          <DeadlineCalculator options={options} />
        </div>
      </Section>

      <Section variant="gradient">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-gold-primary mb-6">
            Three things worth knowing before you rely on any date
          </h2>
          <div className="space-y-5 text-foreground/80 leading-relaxed">
            <p>
              <strong className="text-white">
                The period runs from service, not from the date printed on the
                notice.
              </strong>{" "}
              Notices are often dated days before they reach you. Using the
              printed date will give you a different answer from the one that
              counts.
            </p>
            <p>
              <strong className="text-white">
                Not every period is fixed.
              </strong>{" "}
              Some are set by statute and are the same for everyone — seven
              working days for a REG-17, fifteen days for a Section 139(9)
              defect. Others are chosen by the officer within a range, and the
              date on your notice governs. The calculator tells you which you
              are looking at rather than presenting both as the same thing.
            </p>
            <p>
              <strong className="text-white">
                Missing it is expensive in a specific way.
              </strong>{" "}
              A reply filed in time costs you the time to write it. Once an
              order is passed in your absence, the remedy is an appeal — which
              for GST requires a pre-deposit of part of the disputed tax, and
              has its own limitation period running from the order.
            </p>
          </div>
        </div>
      </Section>

      {/* W6-03: CALC_QA rendered, so the FAQPage describes visible content. */}
      <Section>
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-gold-primary mb-8">
            Common questions about reply deadlines
          </h2>
          <div className="divide-y divide-gold-primary/15 border-t border-gold-primary/15">
            {CALC_QA.map((f) => (
              <div key={f.question} className="py-6">
                <h3 className="font-display text-lg sm:text-xl font-semibold text-white mb-3 leading-snug">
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

      <Section>
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-gold-primary mb-6">
            Read more on the notice you are holding
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {deadlineRules.map((r) => {
              const n = noticeTypes.find((x) => x.slug === r.slug);
              if (!n) return null;
              return (
                <Link
                  key={r.slug}
                  href={`/services/${n.parentSlug}/${n.slug}`}
                  className="group rounded-xl border border-gold-primary/20 bg-gold-primary/5 px-4 py-3 hover:border-gold-primary/50 transition-colors"
                >
                  <span className="block text-sm text-white group-hover:text-gold-primary font-medium transition-colors">
                    {n.shortTitle ?? n.title}
                  </span>
                  <span className="block text-xs text-foreground/55 mt-0.5">
                    {n.provision}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </Section>
    </main>
  );
}
