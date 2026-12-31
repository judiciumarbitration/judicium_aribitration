import type { GlossaryCategory } from "@/data/glossary";

/**
 * Where a glossary reader should go next — W7-01.
 *
 * Search Console for the three months to 31 December 2026 shows the glossary
 * taking the largest share of the site's impressions: eleven of the top
 * eighteen pages by impression are glossary entries, on queries like "drt
 * meaning", "cirp", "reat full form" and "arbitral tribunal meaning". They
 * earn almost no clicks, and the ones they do earn go nowhere.
 *
 * The cause is that every glossary page ended with the same invitation to
 * "speak with senior counsel". Someone who has just searched "cirp full form"
 * is three steps away from instructing anybody — they wanted the definition,
 * and the page jumped straight to a contact form. That is a dead end for the
 * highest-volume entry point on the site.
 *
 * So each category now routes to the work it actually implies. A reader who
 * looked up "operational creditor" is told, in a sentence, what the two sides
 * of that position look like in practice and given the page for each. The
 * contact option stays, but it stops being the only option.
 *
 * Destinations are deliberately specific. "See our insolvency practice" is a
 * weaker next step than "filing a Section 9 petition as an operational
 * creditor", because the second names the thing the reader is deciding about.
 */
export interface GlossaryRoute {
  label: string;
  href: string;
  /** One line on what this page is for — what the reader gets by clicking. */
  blurb: string;
}

export interface GlossaryNext {
  /** The sentence that frames the choice, written for this subject. */
  intro: string;
  routes: GlossaryRoute[];
}

export const GLOSSARY_NEXT: Record<GlossaryCategory, GlossaryNext> = {
  Arbitration: {
    intro:
      "Most people reading this are at one of three points: drafting a clause, trying to start or resist a reference, or living with an award they want set aside or enforced.",
    routes: [
      {
        label: "Section 9 interim relief",
        href: "/practice-areas/arbitration-alternative-dispute-resolution/section-9-interim-relief",
        blurb:
          "Freezing assets or securing the claim before, or during, the arbitration.",
      },
      {
        label: "Section 11 arbitrator appointment",
        href: "/practice-areas/arbitration-alternative-dispute-resolution/section-11-arbitrator-appointment",
        blurb:
          "When the other side will not appoint, and the court has to do it instead.",
      },
      {
        label: "Section 34 — setting aside an award",
        href: "/practice-areas/arbitration-alternative-dispute-resolution/section-34-setting-aside-award",
        blurb:
          "The grounds, the three-month limit, and what a challenge realistically achieves.",
      },
      {
        label: "Arbitration and ADR practice",
        href: "/practice-areas/arbitration-alternative-dispute-resolution",
        blurb: "How the firm runs institutional and ad-hoc references.",
      },
    ],
  },

  Insolvency: {
    intro:
      "The practical question behind most of these terms is which side of a petition you are on — the creditor bringing one, or the company resisting it.",
    routes: [
      {
        label: "Operational creditor petition",
        href: "/practice-areas/insolvency-bankruptcy/operational-creditor-petition",
        blurb:
          "Filing under Section 9, from demand notice to admission.",
      },
      {
        label: "The CIRP process",
        href: "/practice-areas/insolvency-bankruptcy/cirp-process-representation",
        blurb:
          "What happens after admission, and where a creditor's influence actually sits.",
      },
      {
        label: "NCLT filing and representation",
        href: "/practice-areas/insolvency-bankruptcy/nclt-filing-and-representation",
        blurb: "Appearing before the Tribunal, for either side.",
      },
    ],
  },

  "Banking & Recovery": {
    intro:
      "These terms come up in two situations: a lender enforcing security, or a borrower trying to stop it.",
    routes: [
      {
        label: "SARFAESI possession under Section 13",
        href: "/practice-areas/banking-finance/sarfaesi-possession-section-13",
        blurb:
          "The notice, the sixty days, and what the borrower can still do.",
      },
      {
        label: "Securitisation application under Section 17",
        href: "/practice-areas/banking-finance/drt-securitisation-application-section-17",
        blurb: "Challenging a Section 13(4) measure before the DRT.",
      },
      {
        label: "Money recovery and MSME Samadhaan",
        href: "/services/money-recovery-msme-samadhaan",
        blurb:
          "Recovering an unpaid business debt, including the MSME route.",
      },
    ],
  },

  "Tax & GST": {
    intro:
      "If you are reading this because a notice has arrived, the deadline matters more than the definition. These pages start with the deadline.",
    routes: [
      {
        label: "GST notice reply",
        href: "/services/gst-notice-reply",
        blurb:
          "DRC-01, DRC-01A, ASMT-10, REG-17 and APL-01 — what each is and how long you have.",
      },
      {
        label: "Income tax notice reply",
        href: "/services/income-tax-notice-reply",
        blurb:
          "Sections 143(2), 148, 148A(b), 139(9), 156, 245 and 271.",
      },
      {
        label: "Check your reply deadline",
        href: "/tools/notice-reply-deadline-calculator",
        blurb:
          "Enter the date of service and see the dates that follow. Free, nothing is transmitted.",
      },
    ],
  },

  Employment: {
    intro:
      "These terms arise on both sides of a termination — the employer defending one, and the employee contesting it.",
    routes: [
      {
        label: "Labour court and employment disputes",
        href: "/services/labour-court-employment-disputes",
        blurb:
          "Conciliation, reference, and representation before the labour court.",
      },
      {
        label: "Replying to a termination show cause notice",
        href: "/services/labour-court-employment-disputes/termination-show-cause-reply",
        blurb:
          "What a reply has to address, and what an admission in one costs later.",
      },
      {
        label: "Employment and labour practice",
        href: "/practice-areas/labour-employment",
        blurb: "Standing advice on compliance, policy and workforce disputes.",
      },
    ],
  },

  "Real Estate": {
    intro:
      "Most real estate terms here are about the same underlying problem: possession that has not arrived, or a title that will not stand up.",
    routes: [
      {
        label: "RERA complaint for builder delay",
        href: "/practice-areas/real-estate-urban-development/rera-complaint-builder-delay",
        blurb:
          "Refund or possession with interest, and how the choice is made.",
      },
      {
        label: "Real estate and urban development",
        href: "/practice-areas/real-estate-urban-development",
        blurb: "Due diligence, drafting, and development disputes.",
      },
    ],
  },

  Corporate: {
    intro:
      "These terms matter most when the Registrar has written to the company, or when a shareholder dispute has reached the Tribunal.",
    routes: [
      {
        label: "Company registration and ROC compliance",
        href: "/services/company-registration-roc-compliance",
        blurb:
          "Strike-off notices, adjudication penalties and the filings behind them.",
      },
      {
        label: "Oppression and mismanagement before the NCLT",
        href: "/practice-areas/corporate-commercial/oppression-mismanagement-nclt",
        blurb: "Sections 241 and 242, and what relief the Tribunal gives.",
      },
      {
        label: "Corporate and commercial practice",
        href: "/practice-areas/corporate-commercial",
        blurb: "Governance, contracts and outsourced general counsel work.",
      },
    ],
  },

  Litigation: {
    intro:
      "The question behind most litigation terms is whether the matter belongs in a commercial suit, and what interim protection is available meanwhile.",
    routes: [
      {
        label: "Commercial suits under the Commercial Courts Act",
        href: "/practice-areas/dispute-resolution-litigation/commercial-suit-commercial-courts",
        blurb:
          "The specified value threshold, pre-institution mediation, and timelines.",
      },
      {
        label: "Temporary injunction under Order 39",
        href: "/practice-areas/dispute-resolution-litigation/temporary-injunction-order-39",
        blurb:
          "The three tests a court applies, and the evidence each one needs.",
      },
      {
        label: "Dispute resolution and litigation",
        href: "/practice-areas/dispute-resolution-litigation",
        blurb: "Civil, commercial and writ work across North India.",
      },
    ],
  },
};

export function nextStepsFor(category: GlossaryCategory): GlossaryNext {
  return GLOSSARY_NEXT[category];
}
