import Section from "@/components/Section";

export interface QA {
  question: string;
  answer: string;
}

/**
 * A visible FAQ section that emits its own FAQPage schema.
 *
 * W6-04. The Week 6 audit found 178 Q&A pairs across 58 pages that existed
 * only inside FAQPage JSON-LD and were rendered nowhere — a structured data
 * guidelines violation, since markup must describe content visible on the
 * page, and useless to an answer engine extracting from rendered text.
 *
 * Every instance had the same cause: the Q&A was written inline inside the
 * schema object, so there was nothing left for the page to render. Fixing
 * them one at a time fixes today's pages and nothing about tomorrow's.
 *
 * This component takes the array and does both from it. There is no way to
 * use it that emits the markup without also putting the words on the page,
 * which is the point — the failure mode is designed out rather than audited
 * for.
 *
 * Answers are rendered as a plain paragraph directly beneath an <h3> question
 * with nothing in between, because that adjacency is what makes an answer
 * liftable. No accordion: content hidden behind a click is still in the HTML,
 * but it reads as de-emphasised and there is no reason to risk it here.
 */
export default function FaqSection({
  qa,
  pageUrl,
  heading = "Common questions",
  eyebrow,
  variant,
  maxWidth = "max-w-3xl",
}: {
  qa: QA[];
  /** Absolute URL of the page — the FAQPage @id is derived from it. */
  pageUrl: string;
  heading?: string;
  eyebrow?: string;
  variant?: "default" | "gradient";
  maxWidth?: string;
}) {
  if (qa.length === 0) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    mainEntity: qa.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <Section variant={variant}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className={`${maxWidth} mx-auto`}>
        <div className="mb-8">
          {eyebrow && (
            <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-secondary/70 mb-2">
              {eyebrow}
            </span>
          )}
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-gold-primary tracking-tight">
            {heading}
          </h2>
          <div className="mt-4 h-px w-24 bg-linear-to-r from-gold-primary to-transparent" />
        </div>

        <div className="divide-y divide-gold-primary/15 border-t border-gold-primary/15">
          {qa.map((f) => (
            <div key={f.question} className="py-6">
              <h3 className="faq-question font-display text-lg sm:text-xl font-semibold text-white mb-3 leading-snug">
                {f.question}
              </h3>
              <p className="faq-answer text-sm sm:text-base text-foreground/75 leading-relaxed">
                {f.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
