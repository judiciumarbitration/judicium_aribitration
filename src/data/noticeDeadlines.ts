/**
 * Structured deadline rules, for the reply-deadline calculator.
 *
 * ## Why this is not just "notice type → number of days"
 *
 * Most deadline calculators on the web assert a number for every notice.
 * That is wrong often enough to be dangerous, because Indian notice periods
 * fall into three genuinely different categories and only one of them is
 * fixed:
 *
 *  - **statutory** — the statute or the rules fix the period. It is the same
 *    for everyone and a calculator can state it.
 *  - **typical** — a period is usual, but the officer sets it and the notice
 *    governs. A calculator can indicate it, and must say the notice wins.
 *  - **stated** — there is no general period at all. Only the notice knows.
 *
 * The tool surfaces that distinction rather than hiding it. A page that tells
 * someone they have 30 days when their notice says 15 has done real harm, and
 * for a law firm that is a professional problem rather than a UX one.
 *
 * The prose in `noticeTypes.ts` `deadline` remains the authority; this file
 * is a machine-readable restatement of the same thing, and the two must be
 * kept in step.
 */

export type DeadlineBasis = "statutory" | "typical" | "stated";

export interface DeadlineStage {
  /** What this stage is. */
  label: string;
  /** Days from the previous stage, or from the start date for the first. */
  days: number;
  /** Calendar days unless stated — "working" counts working days only. */
  unit?: "calendar" | "working";
  /** What happens at this point. */
  note: string;
}

export interface DeadlineRule {
  /** Matches a slug in noticeTypes.ts. */
  slug: string;
  /** What date the user should enter. */
  startLabel: string;
  basis: DeadlineBasis;
  /**
   * The stages that run from the start date. Multi-stage rules — Section 138
   * is the obvious one — are where a calculator earns its place, because
   * three periods run in sequence and people miss the second.
   */
  stages: DeadlineStage[];
  /** Extension available, where one is. */
  extension?: string;
  /** Shown above the result. The honest caveat for this rule. */
  caveat: string;
}

export const deadlineRules: DeadlineRule[] = [
  // ───────────────────────────────────────────────────────────── GST
  {
    slug: "drc-01-show-cause-notice",
    startLabel: "Date the DRC-01 was served on you",
    basis: "typical",
    stages: [
      {
        label: "Reply due in Form DRC-06",
        days: 30,
        note: "Thirty days is usual, but the officer sets the period and your notice governs.",
      },
    ],
    caveat:
      "The period is stated on the face of your notice. Thirty days is the usual figure, not a statutory one — read the notice and use the date on it.",
  },
  {
    slug: "drc-01a-intimation",
    startLabel: "Date the DRC-01A was served on you",
    basis: "typical",
    stages: [
      {
        label: "Part B reply due",
        days: 15,
        note: "This is the last stage at which the matter can close without a formal demand.",
      },
    ],
    caveat:
      "Fifteen days is usual; the intimation may specify otherwise. Paying with interest at this stage generally ends the matter.",
  },
  {
    slug: "asmt-10-scrutiny-notice",
    startLabel: "Date the ASMT-10 was served on you",
    basis: "statutory",
    stages: [
      {
        label: "Explanation due in Form ASMT-11",
        days: 30,
        note: "A clear reply here frequently ends the matter before any show cause notice.",
      },
    ],
    extension: "The officer may permit a further period on application.",
    caveat:
      "Thirty days from service under the CGST rules. A further period may be permitted if you ask before it expires.",
  },
  {
    slug: "reg-17-cancellation-notice",
    startLabel: "Date the REG-17 was served on you",
    basis: "statutory",
    stages: [
      {
        label: "Reply due in Form REG-18",
        days: 7,
        unit: "working",
        note: "The shortest deadline on this list. Cancellation stops the business issuing tax invoices.",
      },
    ],
    caveat:
      "Seven working days — not seven calendar days. This is the tightest GST deadline and the one most often missed.",
  },
  {
    slug: "apl-01-gst-appeal",
    startLabel: "Date the order was communicated to you",
    basis: "statutory",
    stages: [
      {
        label: "Appeal due in Form APL-01",
        days: 90,
        note: "Three months from communication of the order. A pre-deposit is required.",
      },
      {
        label: "Condonable outer limit",
        days: 30,
        note: "One further month, only on sufficient cause shown. Beyond this the appeal cannot be entertained.",
      },
    ],
    caveat:
      "Three months, extendable by one further month on sufficient cause — and not beyond. The outer limit is hard.",
  },

  // ─────────────────────────────────────────────────────── Income tax
  {
    slug: "section-148a-b-show-cause",
    startLabel: "Date the 148A(b) notice was served on you",
    basis: "statutory",
    stages: [
      {
        label: "Reply due",
        days: 7,
        note: "Not less than seven days — the notice states your actual period, up to thirty.",
      },
    ],
    caveat:
      "The statute sets a floor of seven days and a ceiling of thirty; your notice states which applies. This is the one stage at which a reassessment can be stopped before it starts, so treat the stated date as firm.",
  },
  {
    slug: "section-139-9-defective-return",
    startLabel: "Date of the intimation",
    basis: "statutory",
    stages: [
      {
        label: "Defect must be corrected",
        days: 15,
        note: "If not corrected, the return may be treated as never having been filed.",
      },
    ],
    extension: "Extendable on application to the assessing officer.",
    caveat:
      "Fifteen days from intimation. The consequence of missing it is disproportionate to the defect — the return itself can be treated as not filed.",
  },
  {
    slug: "section-156-demand-notice",
    startLabel: "Date the demand notice was served on you",
    basis: "statutory",
    stages: [
      {
        label: "Payment due",
        days: 30,
        note: "Interest runs on unpaid demand and recovery proceedings may follow.",
      },
    ],
    caveat:
      "Thirty days from service, unless a shorter period is permitted. Filing an appeal does not by itself stay the demand — a separate stay application is needed.",
  },
  {
    slug: "section-245-refund-adjustment",
    startLabel: "Date of the intimation",
    basis: "typical",
    stages: [
      {
        label: "Response due on the portal",
        days: 30,
        note: "Agree or disagree with the proposed adjustment. Silence is treated as agreement.",
      },
    ],
    caveat:
      "Ordinarily thirty days. If the earlier demand being adjusted against is itself disputed, say so within this period — it is much harder afterwards.",
  },
  {
    slug: "section-271-penalty-notice",
    startLabel: "Date the penalty notice was served on you",
    basis: "typical",
    stages: [
      {
        label: "Reply due",
        days: 15,
        note: "Commonly fifteen to thirty days; the notice states the period.",
      },
    ],
    caveat:
      "Penalty proceedings run separately from the assessment. Paying the assessed tax does not conclude them.",
  },

  // ──────────────────────────────────────────────────── Cheque bounce
  {
    slug: "section-138-demand-notice",
    startLabel: "Date on the bank's cheque return memo",
    basis: "statutory",
    stages: [
      {
        label: "Demand notice must reach the drawer",
        days: 30,
        note: "Hard deadline. Missing it extinguishes the right to prosecute on this dishonour.",
      },
      {
        label: "Drawer's period to pay ends",
        days: 15,
        note: "Counted from receipt of your notice. Payment within it ends the matter; a complaint filed during it is premature.",
      },
      {
        label: "Complaint must be filed",
        days: 30,
        note: "One month from the day the payment period expired. Delay may be condoned on sufficient cause.",
      },
    ],
    caveat:
      "Three periods run in sequence and all three matter. The clock starts on the bank's return memo — not the date on the cheque, and not the date you noticed. The second stage is counted from the drawer receiving your notice, so the dates below assume prompt service.",
  },

  // ───────────────────────────────────────────────────────── Recovery
  {
    slug: "order-37-summary-suit",
    startLabel: "Date the summons was served on the defendant",
    basis: "statutory",
    stages: [
      {
        label: "Appearance must be entered",
        days: 10,
        note: "Failure to appear can allow the plaintiff's allegations to be treated as admitted.",
      },
      {
        label: "Application for leave to defend due",
        days: 10,
        note: "Leave is granted only on disclosing facts that raise a triable issue.",
      },
    ],
    caveat:
      "A defendant in a summary suit has no right to defend. Both periods are short and the consequence of missing the first is severe.",
  },

  // ─────────────────────────────────────────────────────── Employment
  {
    slug: "termination-show-cause-reply",
    startLabel: "Date the show cause notice was given to you",
    basis: "stated",
    stages: [],
    caveat:
      "There is no general statutory period — commonly 48 hours to 7 days, and your notice or the standing orders govern. This reply is your main opportunity to put your version on record before a decision is taken, and it is read at every later stage.",
  },
  {
    slug: "labour-commissioner-conciliation-notice",
    startLabel: "Date on the conciliation notice",
    basis: "stated",
    stages: [],
    caveat:
      "The date fixed in the notice governs. Attendance is expected; non-appearance is recorded and weighs against you in any later reference.",
  },

  // ───────────────────────────────────────────────────── Legal notice
  {
    slug: "reply-to-legal-notice",
    startLabel: "Date you received the notice",
    basis: "stated",
    stages: [],
    caveat:
      "Commonly fifteen to thirty days, but unless the notice is one the law requires, that period is the sender's demand rather than a legal deadline. Replying within it is still almost always better than replying after proceedings have begun.",
  },

  // ───────────────────────────────────────── Company / ROC compliance
  {
    slug: "stk-1-strike-off-notice",
    startLabel: "Date on the STK-1 notice",
    basis: "statutory",
    stages: [
      {
        label: "Representation to the Registrar due",
        days: 30,
        note: "Thirty days from the date of the notice, not from the date you received it.",
      },
    ],
    caveat:
      "Thirty days from the notice date under Rule 3 of the 2016 Rules. The period runs from the date on the notice, which is why an STK-1 sent to an unattended registered office is often already half spent when it is read.",
  },
  {
    slug: "section-454-adjudication-notice",
    startLabel: "Date the adjudication notice was served on you",
    basis: "stated",
    stages: [
      {
        label: "Earliest the reply can be due",
        days: 15,
        note: "The Rules set a floor of fifteen days and a ceiling of thirty. Your notice fixes the actual date.",
      },
    ],
    caveat:
      "Shown on the statutory minimum of fifteen days, because that is the earliest your notice could lawfully require. The notice may allow up to thirty — read the date on it and work to that. An appeal against the resulting order runs sixty days from receipt of the order, which is a separate period.",
  },
  {
    slug: "section-206-information-notice",
    startLabel: "Date the Section 206 notice was served on you",
    basis: "stated",
    stages: [
      {
        label: "Earliest the information can be due",
        days: 15,
        note: "Section 206(1) requires a reasonable period; notices commonly allow fifteen to thirty days.",
      },
    ],
    extension:
      "An extension may be sought in writing before the period expires, stating what has been collected and what remains.",
    caveat:
      "The Act fixes no number here — it requires only that the officer allow a reasonable time, and the notice governs. Fifteen days is the shorter end of what is ordinarily allowed, so treat this as the earliest date rather than the real one.",
  },

  // ───────────────────────────────── Trade licence and registration
  {
    slug: "trade-licence-show-cause-notice",
    startLabel: "Date on the municipal show cause notice",
    basis: "stated",
    stages: [
      {
        label: "Earliest cause may need to be shown",
        days: 7,
        note: "Municipal notices are short. Seven days is common; sealing matters can allow as little as three.",
      },
    ],
    caveat:
      "Trade licensing is governed by each corporation's own Act and bye-laws, so there is no single statutory period to compute. Seven days reflects the shorter end of common practice. Your notice is the only authority on the actual date, and where it also fixes a hearing date, that is not an extension of the reply period.",
  },
  {
    slug: "fssai-improvement-notice",
    startLabel: "Date the improvement notice was served on you",
    basis: "statutory",
    stages: [
      {
        label: "Earliest the compliance period can end",
        days: 14,
        note: "Section 32 requires the notice to allow at least fourteen days to remedy the matters stated.",
      },
      {
        label: "Appeal to the Commissioner of Food Safety closes",
        days: 1,
        note: "Fifteen days from the notice. Filing an appeal does not remove the need to remedy what can be remedied.",
      },
    ],
    caveat:
      "Fourteen days is the statutory floor for compliance; your notice may allow longer, and the longer period governs. The appeal date shown runs fifteen days from the notice itself, not from the end of the compliance period.",
  },
  {
    slug: "pollution-board-closure-notice",
    startLabel: "Date on the show cause notice from the Board",
    basis: "stated",
    stages: [
      {
        label: "Earliest cause may need to be shown",
        days: 7,
        note: "Board show cause notices are short and a closure direction can issue immediately on expiry.",
      },
    ],
    caveat:
      "The Air and Water Acts prescribe no fixed reply period for a show cause notice, so the notice governs and seven days reflects the shorter end of practice. If a closure direction has already been issued, the period that matters is the thirty days to appeal to the Appellate Authority, counted from the direction and not from this notice.",
  },
];

export const getDeadlineRule = (slug: string): DeadlineRule | undefined =>
  deadlineRules.find((r) => r.slug === slug);

export const getRuleSlugs = (): string[] => deadlineRules.map((r) => r.slug);

/**
 * Add calendar or working days to a date.
 *
 * Working days skip Saturday and Sunday only. Public holidays are not
 * applied: they vary by state and by year, and a calculator that silently
 * guessed them would produce a confidently wrong date. Where a rule counts
 * working days the result is labelled so the reader knows to check.
 */
export function addDays(
  start: Date,
  days: number,
  unit: "calendar" | "working" = "calendar"
): Date {
  const d = new Date(start.getTime());
  if (unit === "calendar") {
    d.setDate(d.getDate() + days);
    return d;
  }
  let added = 0;
  while (added < days) {
    d.setDate(d.getDate() + 1);
    const day = d.getDay();
    if (day !== 0 && day !== 6) added += 1;
  }
  return d;
}
