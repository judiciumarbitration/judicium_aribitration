/**
 * Information and guide pages — `/guides/{slug}`.
 *
 * The one category of the six-month plan that had not been started: 0 of 14
 * built at the end of Week 3, while every other layer was complete or
 * deliberately short for a documented reason.
 *
 * ## What these are, and what they are not
 *
 * The plan draws the line precisely:
 *
 * > "A blog article answers one question and is written to rank for that
 * > question. An information page is a reference document — the complete
 * > guide to replying to a GST notice, the full checklist of documents for a
 * > trade licence, the timeline and cost of a Section 138 case from filing to
 * > judgment. Blog articles bring traffic; information pages bring links and
 * > keep people on the site."
 *
 * So each page here is written to be **the page someone saves**, not the page
 * that converts them today. The plan is explicit that pushing an
 * informational reader is counterproductive, so the call to action is single
 * and contextual.
 *
 * ## Cannibalisation
 *
 * `/guides/gst-notice-reply-complete-guide` sits beside an existing service
 * pillar at `/services/gst-notice-reply` and six sub-services beneath it. The
 * split held throughout:
 *
 * | | Service page | Guide page |
 * |---|---|---|
 * | Intent | "I need a lawyer for this" | "what is this and what do I do" |
 * | Target | "GST notice reply lawyer Delhi" | "how to reply to a GST notice" |
 * | Voice | what the firm does for you | the whole process, including the parts you can do yourself |
 *
 * ## Accuracy
 *
 * Timelines are statutory and stated only where the statute fixes them.
 * **No government fee amounts are stated anywhere in this file.** Fees are
 * revised by notification and could not be verified from the firm's source
 * material; the same discipline applied to CGST Commissionerate names in
 * W2-06. Where a reader needs a figure the page tells them where the current
 * one is published rather than printing a number that may be wrong.
 */

export interface GuideStep {
  title: string;
  detail: string;
}

export interface GuideChecklist {
  group: string;
  items: string[];
}

export interface GuideTimeline {
  stage: string;
  when: string;
  note: string;
}

export interface GuideFAQ {
  question: string;
  answer: string;
}

export interface Guide {
  slug: string;
  /** Canonical name — nav, breadcrumbs, schema. */
  title: string;
  /** The <title>. Layout appends " | Judicium Arbitration" — keep ≤ 39 chars. */
  seoTitle: string;
  h1: string;
  /** Card and nav label. */
  shortTitle: string;
  /** 90–160 characters. */
  metaDescription: string;
  keywords: string[];
  icon: string;
  /**
   * The service pillar this guide sits above, where one exists.
   *
   * Arbitration and insolvency guides have no service pillar: the ninth
   * pillar was deliberately not built in W1 because it cannibalised the
   * arbitration practice area. Those guides carry `practiceSlug` instead.
   */
  serviceSlug?: string;
  /** The practice area this guide sits above, where there is no pillar. */
  practiceSlug?: string;
  /** One line under the H1 — what the reader gets. */
  standfirst: string;
  /** Opening section: what this is and who it applies to. */
  intro: string[];
  whoThisIsFor: string[];
  /** Drives the HowTo entity. */
  steps: GuideStep[];
  checklist?: GuideChecklist[];
  timeline?: GuideTimeline[];
  /** What people get wrong — the section that earns the bookmark. */
  mistakes: string[];
  statutes: string[];
  faqs: GuideFAQ[];
  /** Slugs this guide links down into. */
  relatedSubServices?: string[];
  relatedFormats?: string[];
  relatedNotices?: string[];
}

export const guides: Guide[] = [
  // ───────────────────────────────────────────────────────────── GST
  {
    slug: "gst-notice-reply-complete-guide",
    title: "How to Reply to a GST Notice — The Complete Guide",
    seoTitle: "How to Reply to a GST Notice",
    h1: "How to Reply to a GST Notice",
    shortTitle: "Replying to a GST notice",
    metaDescription:
      "Every GST notice, what it means, the statutory deadline it carries, and how to reply — DRC-01A, DRC-01, ASMT-10 and REG-17 explained in order.",
    keywords: [
      "how to reply to GST notice",
      "GST notice reply process",
      "DRC-01 reply time limit",
      "ASMT-10 reply",
      "GST show cause notice reply",
    ],
    icon: "📄",
    serviceSlug: "gst-notice-reply",
    standfirst:
      "Which notice you are holding, how long you have, and what a reply has to contain.",
    intro: [
      "A GST notice is not a single document. The department issues several, they arrive in a sequence, and each one carries a different deadline and a different consequence for missing it. The first thing to establish is which one you are holding, because the reply to an ASMT-10 and the reply to a DRC-01 are different exercises with different stakes.",
      "This guide sets out the sequence in the order the notices actually arrive, what each one means, the time you have to respond, and what the reply must contain. It is written for the business owner or accountant who has just received one — not for a tax practitioner.",
      "The single most useful thing to understand is that the earlier notices are opportunities and the later ones are proceedings. A DRC-01A can be resolved by paying or explaining. A DRC-01 begins a formal determination of tax. The cost of treating the first as unimportant is that you end up dealing with the second.",
    ],
    whoThisIsFor: [
      "A business that has received any GST notice and is not sure what it is",
      "An accountant deciding whether a matter needs representation",
      "Anyone facing a deadline on a reply already in progress",
    ],
    steps: [
      {
        title: "Identify the notice by its form number",
        detail:
          "The form number is printed at the top and is the only reliable way to know what you are dealing with. ASMT-10 is a scrutiny notice raising a discrepancy in your return. DRC-01A is an intimation of tax ascertained, issued before any formal demand. DRC-01 is the show cause notice that begins a determination under Section 73 or 74. REG-17 proposes cancellation of your registration.",
      },
      {
        title: "Find the deadline and diarise it the same day",
        detail:
          "Every notice states the period for reply on its face. The period runs from the date of service, not the date you opened the portal. Missing it does not pause the proceeding — the officer may proceed ex parte and pass an order on the material already before them.",
      },
      {
        title: "Download the complete notice and its annexures",
        detail:
          "The computation and the tables identifying the transactions in issue are usually in annexures rather than the notice body. A reply written from the notice alone, without the annexures, almost always addresses the wrong figures.",
      },
      {
        title: "Reconcile the department's figures against your records",
        detail:
          "Most notices arise from a mismatch rather than an allegation — GSTR-2A or 2B against GSTR-3B, GSTR-1 against 3B, or e-way bill data against returns. Identify precisely which transactions the department has picked up and whether the difference is real, timing, or a reporting error.",
      },
      {
        title: "Decide whether this is a disagreement or a correction",
        detail:
          "If the department is right, paying at the DRC-01A stage with interest usually closes the matter and avoids penalty exposure under Section 73. If it is wrong, the reply must say so and prove it. The expensive outcome is contesting something that was correct, or conceding something that was not.",
      },
      {
        title: "Write the reply to the specific paragraphs",
        detail:
          "Address the notice point by point, in its own numbering. A general denial is treated as no reply at all. Each contention needs the document that supports it attached and referred to by name in the text.",
      },
      {
        title: "File through the portal and keep the acknowledgement",
        detail:
          "Replies are filed online against the notice reference. Save the acknowledgement and the ARN. If a personal hearing is offered, ask for it — an adverse order passed without a hearing having been sought is harder to challenge later.",
      },
    ],
    checklist: [
      {
        group: "Always attach",
        items: [
          "The notice itself with all annexures",
          "A reconciliation statement for the period in issue",
          "GSTR-1, GSTR-3B and GSTR-2A/2B for the relevant months",
          "A paragraph-by-paragraph reply referenced to each document",
        ],
      },
      {
        group: "Where input tax credit is in issue",
        items: [
          "Supplier invoices for the credit claimed",
          "Proof of payment to the supplier",
          "Evidence of receipt of the goods or services",
          "The supplier's filing status for the relevant period",
        ],
      },
      {
        group: "Where the dispute is a mismatch",
        items: [
          "A transaction-level comparison showing where the figures diverge",
          "An explanation of any timing difference across periods",
          "Credit notes and amendments already filed",
        ],
      },
    ],
    timeline: [
      {
        stage: "ASMT-10 scrutiny notice",
        when: "Reply within the period stated in the notice",
        note: "The earliest and least serious stage. A clear reply here often ends the matter.",
      },
      {
        stage: "DRC-01A intimation",
        when: "Before a show cause notice is issued",
        note: "The last point at which the matter can be closed by payment or explanation without a formal demand.",
      },
      {
        stage: "DRC-01 show cause notice",
        when: "Reply within the period stated, in DRC-06",
        note: "A formal determination under Section 73 or 74 has begun.",
      },
      {
        stage: "Order in DRC-07",
        when: "After the reply and any hearing",
        note: "The demand is confirmed. The appeal window starts running from service of this order.",
      },
      {
        stage: "Appeal in APL-01",
        when: "Within three months of the order",
        note: "Extendable by one further month on sufficient cause. A pre-deposit is required.",
      },
    ],
    mistakes: [
      "Treating a DRC-01A as routine correspondence. It is the cheapest stage to resolve a matter and the one most often ignored.",
      "Replying from the notice without opening the annexures, and so answering a case that was not made.",
      "Filing a general denial. An unparticularised reply is given no weight and leaves the officer's figures unanswered.",
      "Missing the deadline and assuming it can be explained later. The proceeding continues without you.",
      "Not asking for a personal hearing. It costs nothing and its absence weakens any later challenge.",
      "Paying a demand that is wrong because the amount is small. It is treated as acceptance and makes the same issue harder to contest in later periods.",
    ],
    statutes: [
      "Central Goods and Services Tax Act, 2017",
      "Central Goods and Services Tax Rules, 2017",
    ],
    faqs: [
      {
        question: "How long do I have to reply to a GST notice?",
        answer:
          "The period is stated on the face of each notice and runs from the date of service. It varies by notice type and by what the officer has specified, so the date on your notice governs — not a general rule. Diarise it the day the notice arrives.",
      },
      {
        question: "What happens if I ignore a GST notice?",
        answer:
          "The officer may proceed ex parte and pass an order on the material already on record. You then face a confirmed demand with interest and penalty, and your remedy is an appeal with a pre-deposit rather than a reply that costs nothing.",
      },
      {
        question: "Is a DRC-01A the same as a show cause notice?",
        answer:
          "No. DRC-01A is an intimation of tax ascertained, issued before a show cause notice. It is an opportunity to pay or explain. DRC-01 is the show cause notice itself and begins a formal determination of tax.",
      },
      {
        question: "Can I reply to a GST notice myself?",
        answer:
          "For a straightforward reporting error with clear documents, often yes. Where input tax credit is denied, where Section 74 is invoked, or where the amount is material, the reply shapes everything that follows including the appeal — and it is worth having drafted properly.",
      },
      {
        question: "Does paying the tax end the matter?",
        answer:
          "At the DRC-01A stage, payment with interest generally closes it. After a show cause notice has been issued the position depends on which section is invoked and whether penalty is in issue, so paying alone may not conclude the proceeding.",
      },
    ],
    relatedNotices: [
      "drc-01-show-cause-notice",
      "drc-01a-intimation",
      "asmt-10-scrutiny-notice",
      "reg-17-cancellation-notice",
    ],
    relatedFormats: ["gst-drc-01-reply-format", "asmt-10-reply-format"],
    relatedSubServices: ["itc-mismatch-gstr-2a-3b", "gst-appeal-filing-representation"],
  },

  // ─────────────────────────────────────────────────── Cheque bounce
  {
    slug: "cheque-bounce-case-timeline-india",
    title: "Section 138 Cheque Bounce — The Complete Timeline",
    seoTitle: "Cheque Bounce Case Timeline",
    h1: "Section 138 Cheque Bounce: The Complete Timeline",
    shortTitle: "Cheque bounce timeline",
    metaDescription:
      "Every deadline in a Section 138 cheque bounce case, from dishonour to judgment — the 30-day notice, the 15-day wait, and the one-month filing window.",
    keywords: [
      "cheque bounce case timeline",
      "section 138 time limit",
      "cheque bounce notice 30 days",
      "section 138 procedure",
      "cheque bounce case duration",
    ],
    icon: "🧾",
    serviceSlug: "cheque-bounce-section-138",
    standfirst:
      "Three hard deadlines decide whether you have a case at all. Here they are, in order.",
    intro: [
      "A cheque bounce prosecution under Section 138 of the Negotiable Instruments Act is unusual among Indian remedies in that it is governed almost entirely by dates. Three periods run in sequence, and missing any of them extinguishes the right to prosecute on that cheque. No amount of merit recovers a missed deadline.",
      "This guide sets out those periods in order, what has to happen in each, and what the case looks like after filing. It is written for the person holding a dishonoured cheque who needs to know what to do this week, and for the person who has received a demand notice and needs to know what it means.",
      "The thing worth knowing before anything else: the clock starts on the date of the bank's dishonour memo, not the date on the cheque and not the date you discovered the problem.",
    ],
    whoThisIsFor: [
      "Anyone holding a cheque that has been returned unpaid",
      "A business deciding whether to prosecute or pursue recovery instead",
      "Anyone who has received a Section 138 demand notice",
    ],
    steps: [
      {
        title: "Get the dishonour memo from the bank",
        detail:
          "The memo is the document that starts every period in the case. It must show the reason for return — insufficient funds, exceeds arrangement, or account closed among others. Keep the original; it is primary evidence and will be needed at trial.",
      },
      {
        title: "Issue the demand notice within 30 days",
        detail:
          "A written demand for the cheque amount must reach the drawer within 30 days of receiving information of dishonour. This is the deadline most often missed. Send it by a method that produces proof of dispatch and delivery, and keep the postal receipt and tracking.",
      },
      {
        title: "Wait 15 days from receipt of the notice",
        detail:
          "The drawer has 15 days from receiving the notice to pay. A complaint filed before that period expires is premature and liable to be dismissed. If payment is made within the 15 days, the offence is not made out and the matter ends.",
      },
      {
        title: "File the complaint within one month",
        detail:
          "If the 15 days pass without payment, the cause of action arises and the complaint must be filed within one month of that date before the magistrate having jurisdiction. Late filing may be condoned on sufficient cause shown, but it is an application you would rather not have to make.",
      },
      {
        title: "Appear for pre-summoning evidence",
        detail:
          "The complainant leads evidence on affidavit to satisfy the magistrate that a case is made out. If satisfied, the court issues summons to the accused.",
      },
      {
        title: "Consider interim compensation",
        detail:
          "Where the accused pleads not guilty, the court may direct interim compensation of up to twenty per cent of the cheque amount, payable during the trial. This is a significant practical lever and is frequently not asked for.",
      },
      {
        title: "Trial and judgment",
        detail:
          "The statutory presumption operates in the complainant's favour once the cheque and signature are established; the burden shifts to the accused to rebut it. Most defended matters turn on whether the accused can show the cheque was not issued for a legally enforceable debt.",
      },
    ],
    timeline: [
      {
        stage: "Cheque dishonoured",
        when: "Day 0",
        note: "The bank's return memo is the trigger. Every subsequent period runs from here.",
      },
      {
        stage: "Demand notice issued",
        when: "Within 30 days",
        note: "Hard deadline. Missing it extinguishes the right to prosecute on that cheque.",
      },
      {
        stage: "Payment period for the drawer",
        when: "15 days from receipt of the notice",
        note: "Payment within this period ends the matter. A complaint filed during it is premature.",
      },
      {
        stage: "Complaint filed",
        when: "Within 1 month of the 15 days expiring",
        note: "Filed before the magistrate with jurisdiction. Delay may be condoned on sufficient cause.",
      },
      {
        stage: "Summons issued",
        when: "After pre-summoning evidence",
        note: "The court must be satisfied a prima facie case exists.",
      },
      {
        stage: "Interim compensation",
        when: "On a plea of not guilty",
        note: "Up to 20% of the cheque amount, payable during the trial.",
      },
    ],
    mistakes: [
      "Counting the 30 days from the date written on the cheque rather than from the bank's dishonour memo.",
      "Sending the demand notice by ordinary post, leaving no proof of dispatch when service is later disputed.",
      "Filing the complaint before the 15-day payment period has expired. The complaint is premature and liable to be dismissed.",
      "Presenting the cheque repeatedly and assuming each presentation restarts the 30 days. It does not restart a notice period already missed.",
      "Not claiming interim compensation, which is often the fastest money the complainant will see.",
      "Treating a Section 138 prosecution as a substitute for a recovery suit. It is a criminal remedy for dishonour; a summary suit may recover the debt faster.",
    ],
    statutes: ["Negotiable Instruments Act, 1881", "Code of Civil Procedure, 1908"],
    faqs: [
      {
        question: "How long does a cheque bounce case take in India?",
        answer:
          "The statutory steps before filing take roughly two months — 30 days for the notice, 15 days for payment, then a month to file. The trial itself varies widely by court and by whether the matter is defended, and is measured in months to years rather than weeks.",
      },
      {
        question: "What if I miss the 30-day notice period?",
        answer:
          "The right to prosecute on that dishonour is lost. If the cheque is still within its validity period it can be presented again, and a fresh dishonour gives a fresh cause of action with a fresh 30 days. The underlying debt can also still be recovered through a civil suit.",
      },
      {
        question: "Can I file a cheque bounce case and a recovery suit together?",
        answer:
          "Yes. The Section 138 prosecution is a criminal remedy for dishonour of the instrument; a civil suit recovers the debt. They are distinct and can run in parallel.",
      },
      {
        question: "Where is a cheque bounce case filed?",
        answer:
          "Before the magistrate having jurisdiction over the place where the complainant's bank branch is situated — the branch where the cheque was presented for collection.",
      },
      {
        question: "What happens if the drawer pays after the notice?",
        answer:
          "If the full cheque amount is paid within 15 days of receiving the notice, no offence is made out and the matter ends. Payment after that period does not extinguish the offence, though it is relevant to sentence and to compounding.",
      },
    ],
    relatedNotices: ["section-138-demand-notice"],
    relatedFormats: ["cheque-bounce-legal-notice-format", "reply-to-section-138-notice-format"],
    relatedSubServices: [
      "section-138-complaint-filing-trial",
      "interim-compensation-section-143a",
      "cheque-bounce-defence-quashing",
    ],
  },

  // ───────────────────────────────────────────── Company registration
  {
    slug: "private-limited-company-registration-checklist",
    title: "Private Limited Company Registration — Document Checklist",
    seoTitle: "Company Registration Checklist",
    h1: "Private Limited Company Registration: The Document Checklist",
    shortTitle: "Company registration checklist",
    metaDescription:
      "Every document needed to register a private limited company in India, what each one must show, and the order the registration actually happens in.",
    keywords: [
      "private limited company registration documents",
      "company registration checklist India",
      "documents required for company incorporation",
      "SPICe+ documents",
      "company registration process",
    ],
    icon: "🏢",
    serviceSlug: "company-registration-roc-compliance",
    standfirst:
      "The complete document list, what each one has to show, and where applications usually stall.",
    intro: [
      "Most company incorporations are delayed not by the Registrar but by documents that do not match. A name on a PAN that differs from the name on a utility bill, an address proof older than the permitted period, a photograph that fails the portal's format check — each sends the application back for resubmission and costs a week.",
      "This guide lists what is needed, what each document must actually show, and the order the process runs in. It is written for a founder preparing to incorporate, or an adviser assembling a file.",
      "The underlying point: incorporation is a verification exercise. Every document is being checked against every other document, and the application proceeds at the speed of the weakest one in the file.",
    ],
    whoThisIsFor: [
      "Founders incorporating a private limited company for the first time",
      "Anyone whose incorporation application has been marked for resubmission",
      "Advisers assembling an incorporation file",
    ],
    steps: [
      {
        title: "Obtain a Digital Signature Certificate for each subscriber and director",
        detail:
          "Every subscriber to the memorandum and every proposed director needs a DSC, because the incorporation forms are signed digitally. This is usually the first thing to start and the thing most often left to last.",
      },
      {
        title: "Reserve the name",
        detail:
          "The proposed name must not be identical or too nearly resembling an existing company or a registered trade mark, and must not fall foul of the undesirable-names rules. Offering a second choice is sensible; names are rejected more often than founders expect.",
      },
      {
        title: "Decide the registered office and secure its proof",
        detail:
          "The registered office determines which Registrar has jurisdiction and where statutory notices are served. You need proof of the address and, where the premises are not owned by the company, the owner's no-objection to its use.",
      },
      {
        title: "Draft the memorandum and articles",
        detail:
          "The memorandum states the objects the company may pursue; the articles govern its internal management. Standard articles are adequate for a simple company, but where there is more than one founder the provisions on transfer of shares, board composition and deadlock are worth drafting deliberately rather than adopting by default.",
      },
      {
        title: "File the integrated incorporation application",
        detail:
          "Incorporation is filed through a single integrated form covering name, incorporation, director identification, PAN, TAN and the statutory registrations that accompany them. The linked applications are processed together, which is why an error in one holds up all of them.",
      },
      {
        title: "Respond promptly to any resubmission",
        detail:
          "Where the Registrar marks the form for resubmission, the defect is stated and a period is allowed to correct it. Resubmissions are time-limited; letting one lapse means starting the application again.",
      },
      {
        title: "Complete the post-incorporation steps",
        detail:
          "Incorporation is the start of the compliance obligations, not the end of the exercise. The declaration of commencement of business, the opening of the bank account, the first board meeting and the auditor's appointment all follow within defined periods.",
      },
    ],
    checklist: [
      {
        group: "For every director and subscriber",
        items: [
          "PAN card",
          "Identity proof — passport, voter ID, driving licence or Aadhaar",
          "Address proof — bank statement or utility bill, recent, in the same name",
          "Passport-size photograph meeting the portal's format requirements",
          "Digital Signature Certificate",
          "For a foreign national or non-resident, a passport and documents attested as required",
        ],
      },
      {
        group: "For the registered office",
        items: [
          "Proof of the address — a recent utility bill in the owner's name",
          "No-objection certificate from the owner of the premises",
          "Rent agreement or lease, where the premises are taken on rent",
        ],
      },
      {
        group: "For the company itself",
        items: [
          "Proposed name, with an alternative",
          "Memorandum of association setting out the objects",
          "Articles of association",
          "Declarations and consents from the proposed directors",
          "Details of authorised and paid-up capital and the shareholding split",
        ],
      },
    ],
    mistakes: [
      "Name mismatches across documents — a middle name on the PAN that does not appear on the address proof is the single most common cause of resubmission.",
      "Address proof that is older than the period the rules allow. Utility bills and bank statements must be recent.",
      "Leaving the Digital Signature Certificates until the forms are ready. They take time to issue and hold up everything.",
      "Adopting standard articles where there are several founders, and discovering the gaps when the founders disagree.",
      "Choosing an objects clause too narrowly drafted for what the business will actually do within a year.",
      "Treating incorporation as the finish line, and missing the post-incorporation filings that follow within weeks.",
    ],
    statutes: ["Companies Act, 2013"],
    faqs: [
      {
        question: "What documents are required to register a private limited company?",
        answer:
          "For each director and subscriber: PAN, identity proof, recent address proof, a photograph and a digital signature. For the company: the proposed name, memorandum and articles, proof of the registered office address and the owner's no-objection, and the directors' declarations and consents.",
      },
      {
        question: "How many directors and shareholders does a private limited company need?",
        answer:
          "A private limited company requires a minimum of two directors and two shareholders, and at least one director must be resident in India. The same people can be both directors and shareholders.",
      },
      {
        question: "Can I register a company at my residential address?",
        answer:
          "Yes. A residential address can be the registered office provided you can produce proof of the address and a no-objection certificate from the owner. The registered office determines which Registrar has jurisdiction.",
      },
      {
        question: "Why do company registration applications get rejected?",
        answer:
          "Most rejections and resubmissions are documentary rather than substantive — a name that differs across documents, an address proof that is out of date, a photograph in the wrong format, or a proposed name too close to an existing company or trade mark.",
      },
      {
        question: "What has to be done after the company is incorporated?",
        answer:
          "Several things follow within defined periods: the declaration of commencement of business, opening the bank account and depositing the subscription money, holding the first board meeting, and appointing the first auditor. Missing these attracts penalties despite the company being validly incorporated.",
      },
    ],
    relatedSubServices: [
      "private-limited-company-registration",
      "llp-registration",
      "one-person-company-registration",
      "annual-roc-filing-dir-3-kyc",
    ],
  },

  // ─────────────────────────────────────────────── MSME Samadhaan
  {
    slug: "msme-samadhaan-delayed-payment-guide",
    title: "MSME Samadhaan — Recovering Delayed Payment",
    seoTitle: "MSME Samadhaan Delayed Payment",
    h1: "MSME Samadhaan: Recovering Delayed Payment",
    shortTitle: "MSME delayed payment",
    metaDescription:
      "How a registered micro or small enterprise recovers delayed payment with compound interest at three times the bank rate, and what the process requires.",
    keywords: [
      "MSME Samadhaan",
      "MSME delayed payment interest",
      "MSEFC reference",
      "45 day payment rule MSME",
      "recover payment from buyer MSME",
    ],
    icon: "⚖️",
    serviceSlug: "money-recovery-msme-samadhaan",
    standfirst:
      "A remedy most suppliers do not know they have, and the registration that unlocks it.",
    intro: [
      "A registered micro or small enterprise that has supplied goods or services and not been paid has a remedy that is materially better than an ordinary recovery suit. The buyer is liable to pay compound interest, with monthly rests, at three times the bank rate notified by the Reserve Bank — and the reference is heard by a statutory council rather than a civil court.",
      "Most suppliers never use it, usually because they do not know it exists or because they are not registered. The registration is the gateway: without it on the relevant date, the remedy is not available however clear the debt.",
      "This guide explains who qualifies, what the time limits are, how the reference works, and what the enterprise needs to have in order before it starts.",
    ],
    whoThisIsFor: [
      "A micro or small enterprise with unpaid invoices",
      "A supplier deciding between an MSEFC reference and a civil suit",
      "A buyer who has received a reference and needs to understand the exposure",
    ],
    steps: [
      {
        title: "Confirm the enterprise is registered and was registered at the right time",
        detail:
          "The remedy depends on Udyam registration. The critical question is whether the enterprise held registration when the supply was made, not merely whether it holds one now. This is the first thing the other side will test.",
      },
      {
        title: "Establish the date payment became due",
        detail:
          "Where the contract fixes a payment date, that date governs, subject to the statutory outer limit of forty-five days from acceptance or deemed acceptance of the goods or services. Where there is no agreed date, a shorter default period applies. Everything downstream depends on fixing this date correctly.",
      },
      {
        title: "Calculate the interest properly",
        detail:
          "Interest runs from the appointed day at three times the bank rate notified by the Reserve Bank, compounded with monthly rests. This is a punitive rate by design and it is frequently the largest component of the claim by the time the matter is heard.",
      },
      {
        title: "Send a demand before filing",
        detail:
          "A reference can be filed without a prior demand, but a clear written demand setting out the invoices, the due dates and the interest computation frequently produces payment, and it establishes the supplier's position if the matter proceeds.",
      },
      {
        title: "File the reference with the Facilitation Council",
        detail:
          "The reference goes to the Micro and Small Enterprise Facilitation Council of the state in which the supplier is located. Filing is online through the Samadhaan portal and the reference is directed to the appropriate council.",
      },
      {
        title: "Conciliation first, then arbitration",
        detail:
          "The Council first attempts conciliation. If that fails, it either takes up the dispute as arbitration itself or refers it to an institution, and the Arbitration and Conciliation Act applies as if the arbitration were under an agreement between the parties.",
      },
      {
        title: "Enforce the award",
        detail:
          "An award of the Council is enforceable as a decree. A buyer seeking to set it aside faces a statutory pre-deposit requirement, which is a substantial practical deterrent to tactical challenges.",
      },
    ],
    checklist: [
      {
        group: "Before filing",
        items: [
          "Udyam registration certificate, valid for the period of supply",
          "Purchase orders or the contract",
          "Invoices, with dates of supply",
          "Proof of delivery or acceptance — delivery challans, acknowledgements, email confirmations",
          "Ledger showing payments received and the balance",
          "Interest computation from the appointed day",
        ],
      },
      {
        group: "Strengthens the reference",
        items: [
          "Written demand and the buyer's reply, if any",
          "Correspondence acknowledging the debt or promising payment",
          "Any admission in the buyer's own ledger or reconciliation",
        ],
      },
    ],
    timeline: [
      {
        stage: "Supply and acceptance",
        when: "Day 0",
        note: "Acceptance, or deemed acceptance where no objection is raised within the statutory period.",
      },
      {
        stage: "Appointed day",
        when: "The agreed date, or at most 45 days from acceptance",
        note: "Interest begins to run from this date.",
      },
      {
        stage: "Reference filed",
        when: "Any time after the appointed day",
        note: "Filed with the Facilitation Council of the supplier's state.",
      },
      {
        stage: "Conciliation",
        when: "First stage before the Council",
        note: "Many matters settle here, which is the point of the stage.",
      },
      {
        stage: "Arbitration",
        when: "If conciliation fails",
        note: "Conducted by the Council or referred to an institution.",
      },
      {
        stage: "Award and enforcement",
        when: "After the arbitration concludes",
        note: "Enforceable as a decree. A challenge requires a statutory pre-deposit.",
      },
    ],
    mistakes: [
      "Assuming registration can be obtained now and applied to past supplies. The registration position at the time of supply is what matters.",
      "Claiming simple interest. The statute provides compound interest with monthly rests at three times the bank rate, and the difference over a long default is substantial.",
      "Getting the appointed day wrong, which moves the entire interest computation.",
      "Filing in the wrong state's Council. The reference belongs with the Council where the supplier is located.",
      "Accepting a settlement at the invoice value alone, writing off an interest entitlement that is often larger than the principal.",
      "Not keeping proof of delivery or acceptance, which is what the buyer will dispute if nothing else is available.",
    ],
    statutes: [
      "Micro, Small and Medium Enterprises Development Act, 2006",
      "Arbitration and Conciliation Act, 1996",
    ],
    faqs: [
      {
        question: "What is the MSME 45-day payment rule?",
        answer:
          "A buyer must pay a registered micro or small enterprise by the date agreed in the contract, and in any event within forty-five days of acceptance or deemed acceptance of the goods or services. Beyond that date the buyer is liable for interest under the statute.",
      },
      {
        question: "How much interest can an MSME claim on delayed payment?",
        answer:
          "Compound interest with monthly rests at three times the bank rate notified by the Reserve Bank of India, running from the appointed day. The rate is punitive by design, and over a long default the interest frequently exceeds the principal.",
      },
      {
        question: "Do I need to be registered to use MSME Samadhaan?",
        answer:
          "Yes. Udyam registration is the gateway to the remedy, and what matters is whether the enterprise was registered when the supply was made — not whether it has registered since.",
      },
      {
        question: "Is MSME Samadhaan faster than a civil suit?",
        answer:
          "Generally yes. The matter goes to conciliation and then arbitration before a statutory council rather than into the civil court list, and the award is enforceable as a decree. The pre-deposit required of a buyer who challenges an award also discourages tactical appeals.",
      },
      {
        question: "Can a medium enterprise use MSME Samadhaan?",
        answer:
          "No. The delayed payment provisions protect micro and small enterprises as suppliers. A medium enterprise does not get the benefit of the interest provisions in the same way, and would ordinarily pursue recovery through a civil suit or arbitration under its contract.",
      },
    ],
    relatedSubServices: ["execution-enforcement-of-decrees"],
    relatedFormats: ["msme-samadhaan-application-format", "legal-notice-money-recovery-format"],
  },

  // ──────────────────────────────────────────────────── Income tax
  {
    slug: "income-tax-notice-sections-explained",
    title: "Income Tax Notices — Which Section, What It Means",
    seoTitle: "Income Tax Notice Sections",
    h1: "Income Tax Notices: Which Section, What It Means",
    shortTitle: "Income tax notices explained",
    metaDescription:
      "Section 143(2), 148, 148A(b), 139(9), 156, 245 and 271 explained — what each income tax notice means, what triggers it, and how long you have.",
    keywords: [
      "income tax notice sections",
      "section 143(2) notice meaning",
      "section 148 notice",
      "section 148A(b) reply",
      "income tax notice time limit",
    ],
    icon: "📊",
    serviceSlug: "income-tax-notice-reply",
    standfirst:
      "Seven notices, what each one actually means, and which ones you cannot afford to leave.",
    intro: [
      "Income tax notices are identified by the section under which they are issued, and the section tells you almost everything that matters — what has triggered it, how serious it is, and what your options are. A notice under Section 139(9) is an administrative correction. A notice under Section 148 reopens a completed assessment and is an entirely different matter.",
      "This guide explains the notices a taxpayer is most likely to receive, in rough order of seriousness, with what triggers each and what a response needs to do. It is written for an individual or small business that has received one and wants to know how worried to be.",
      "One general point: the department's systems now issue a great many notices automatically from data matching. Receiving one is not an accusation. Ignoring one, however, converts a question into a determination.",
    ],
    whoThisIsFor: [
      "Anyone who has received an income tax notice and does not know what it is",
      "A taxpayer deciding whether a notice needs professional help",
      "Anyone facing a reassessment and wanting to understand the stages",
    ],
    steps: [
      {
        title: "Section 139(9) — defective return",
        detail:
          "The return as filed is incomplete or internally inconsistent. The notice specifies the defect and allows a period to correct it. If it is not corrected the return may be treated as never having been filed, which carries consequences well beyond the original defect.",
      },
      {
        title: "Section 143(1) — intimation",
        detail:
          "An automated processing result, adjusting arithmetic errors or obvious inconsistencies. It is not an assessment. Where the adjustment is wrong, there is a rectification route rather than an appeal.",
      },
      {
        title: "Section 143(2) — scrutiny",
        detail:
          "The return has been selected for scrutiny assessment and the officer proposes to examine it in detail. This is a real examination with a defined time limit for completion, and what is produced in response shapes the assessment order.",
      },
      {
        title: "Section 148A(b) — show cause before reassessment",
        detail:
          "Issued before any reassessment notice. The department states the information suggesting income has escaped assessment and gives the taxpayer an opportunity to explain. This is the stage at which a reassessment can be stopped, and it is the most important of the reassessment notices to answer properly.",
      },
      {
        title: "Section 148 — reassessment",
        detail:
          "Issued after the Section 148A procedure, requiring a return for the year in question. A completed assessment is being reopened, sometimes years later. The validity of the notice itself — jurisdiction, timing, and whether the procedure was followed — is frequently as important as the merits.",
      },
      {
        title: "Section 156 — demand notice",
        detail:
          "Tax has been determined and is payable. The notice specifies the amount and the period for payment. Interest runs on unpaid demand, and recovery proceedings follow. Filing an appeal does not by itself stay the demand; a separate stay application is needed.",
      },
      {
        title: "Section 271 and related — penalty",
        detail:
          "Penalty proceedings are separate from the assessment and are initiated by their own notice. A taxpayer who has settled the assessment is often surprised to receive one. Penalty is not automatic and the response matters.",
      },
      {
        title: "Section 245 — adjustment of refund",
        detail:
          "The department proposes to set a refund due to you against an outstanding demand from another year. Where the earlier demand is itself disputed, the adjustment can be contested — but only if the intimation is answered within the period given.",
      },
    ],
    mistakes: [
      "Treating a Section 148A(b) notice as preliminary and answering it thinly. It is the one opportunity to prevent reassessment entirely.",
      "Assuming a Section 143(1) intimation is an assessment and filing an appeal, when rectification is the correct route.",
      "Letting a Section 139(9) defect lapse, so the return is treated as never filed and the consequences compound.",
      "Filing an appeal against a demand and assuming recovery is suspended. A stay must be applied for separately.",
      "Responding to a reassessment notice on the merits without examining whether the notice was validly issued at all.",
      "Ignoring a Section 245 intimation, which allows a refund to be adjusted against a demand that may itself be wrong.",
    ],
    statutes: ["Income-tax Act, 1961"],
    faqs: [
      {
        question: "What does a Section 143(2) notice mean?",
        answer:
          "Your return has been selected for scrutiny assessment. The assessing officer proposes to examine it in detail and will ask for documents and explanations. It is a real examination, not an automated intimation, and there is a statutory time limit within which the assessment must be completed.",
      },
      {
        question: "What is the difference between Section 148 and Section 148A(b)?",
        answer:
          "Section 148A(b) is a show cause notice issued before reassessment, setting out the information suggesting income escaped assessment and inviting an explanation. Section 148 is the reassessment notice itself, issued after that procedure. The 148A(b) stage is the opportunity to stop the reassessment.",
      },
      {
        question: "How long do I have to reply to an income tax notice?",
        answer:
          "The period is stated in the notice and varies by section. Some allow a fixed number of days from service; others specify a date for compliance. The date on your notice governs, and extensions are requested rather than assumed.",
      },
      {
        question: "Does filing an appeal stop recovery of a tax demand?",
        answer:
          "No. An appeal does not by itself stay the demand raised under Section 156. A separate application for stay of demand has to be made, and recovery can proceed in the meantime if it is not.",
      },
      {
        question: "Can penalty be imposed after I have paid the tax?",
        answer:
          "Yes. Penalty proceedings are separate from the assessment and are initiated by their own notice. Paying the assessed tax does not conclude them, and the response to the penalty notice is what determines whether penalty is levied.",
      },
    ],
    relatedNotices: [
      "section-143-2-scrutiny-notice",
      "section-148-reassessment-notice",
      "section-148a-b-show-cause",
      "section-156-demand-notice",
      "section-271-penalty-notice",
      "section-245-refund-adjustment",
      "section-139-9-defective-return",
    ],
    relatedSubServices: ["income-tax-scrutiny-representation", "appeal-before-cit-appeals"],
  },

  // ───────────────────────────────────────────────── Legal notice
  {
    slug: "how-to-reply-to-a-legal-notice",
    title: "How to Reply to a Legal Notice",
    seoTitle: "How to Reply to a Legal Notice",
    h1: "How to Reply to a Legal Notice",
    shortTitle: "Replying to a legal notice",
    metaDescription:
      "What a legal notice is, whether you must reply, what the reply should and should not contain, and what happens if you ignore it.",
    keywords: [
      "how to reply to legal notice",
      "legal notice reply format",
      "is it compulsory to reply to legal notice",
      "what happens if I ignore a legal notice",
      "legal notice reply time",
    ],
    icon: "✉️",
    serviceSlug: "legal-notice-drafting-reply",
    standfirst:
      "Whether you have to reply, what a reply should say, and the things people put in writing that they later regret.",
    intro: [
      "A legal notice is a formal written demand sent before proceedings, usually setting out a claim, a basis for it, and a period within which the recipient is asked to comply. For a few causes of action a notice is a statutory precondition to suing. For most it is not — it is a step the sender has chosen to take.",
      "That distinction matters, because it determines what your reply is for. Where notice is mandatory, the exchange is part of the procedure. Where it is not, the notice is an opening position, and your reply is the first thing a court will read about what you say happened.",
      "This guide covers whether you must reply, what a reply should contain, what it should avoid, and what follows if you say nothing. It is written for the recipient.",
    ],
    whoThisIsFor: [
      "Anyone who has received a legal notice and is deciding what to do",
      "A business that receives notices regularly and wants a consistent approach",
      "Anyone who has ignored a notice and now faces proceedings",
    ],
    steps: [
      {
        title: "Read it for what is actually being claimed",
        detail:
          "Separate the allegations of fact from the legal characterisation and the demand. Most notices mix all three, and the facts are the only part you can usefully admit, deny or explain.",
      },
      {
        title: "Check the deadline and whether it has any legal force",
        detail:
          "A period stated in a notice — commonly fifteen or thirty days — is the sender's demand, not a statutory limit, unless the notice is one the law requires. It is still worth meeting: a reply sent after proceedings have begun has lost most of its value.",
      },
      {
        title: "Work out whether a reply helps you",
        detail:
          "A reply that corrects a factual error, produces a document the sender has not seen, or sets out a defence clearly can end a matter before it starts. A reply that restates a weak position in writing can harm you. The question is not whether you are obliged to reply but whether replying improves your position.",
      },
      {
        title: "Gather the documents before drafting",
        detail:
          "Contracts, invoices, correspondence, delivery records, payment proof. The reply should refer to documents you actually hold, because the ones you cite will be the ones produced later.",
      },
      {
        title: "Answer the allegations specifically",
        detail:
          "Deal with each allegation in the notice's own numbering. Admit what is true, deny what is not, and explain what is incomplete. A general denial of everything, including things plainly correct, damages credibility at the outset.",
      },
      {
        title: "Say nothing you cannot stand behind",
        detail:
          "A reply is admissible. Admissions made in it are difficult to withdraw, and promises made in it are enforceable. Do not offer a payment schedule you cannot keep, and do not acknowledge a debt you intend to dispute.",
      },
      {
        title: "Send it in a way that proves delivery, and keep the file",
        detail:
          "Send by a method producing proof of dispatch and delivery. Keep the notice, the reply, the postal receipt and the delivery record together. Where a matter proceeds, this file is the first thing your advocate will ask for.",
      },
    ],
    mistakes: [
      "Ignoring the notice because the deadline is not statutory. Silence is routinely pleaded as acquiescence and it costs you the chance to end the matter cheaply.",
      "Replying in anger, on the same day, without the documents in front of you.",
      "Making a blanket denial that includes facts which are obviously true.",
      "Acknowledging the debt while disputing the amount, which concedes liability and reduces the dispute to arithmetic.",
      "Proposing a payment plan to buy time. An unperformed promise in a reply is evidence against you.",
      "Sending the reply by a method that leaves no proof it was sent.",
    ],
    statutes: ["Code of Civil Procedure, 1908", "Indian Contract Act, 1872"],
    faqs: [
      {
        question: "Is it compulsory to reply to a legal notice?",
        answer:
          "Usually not. For most claims a legal notice is a step the sender chooses to take rather than one the law requires, and there is no legal obligation to answer. But silence is commonly pleaded against the recipient, and replying is often the cheapest opportunity to end the matter.",
      },
      {
        question: "What happens if I ignore a legal notice?",
        answer:
          "The sender can proceed to file. Your silence will typically be referred to in the pleadings as showing you had no answer, and you lose the chance to resolve the dispute before costs begin to run. Ignoring it does not prevent proceedings or weaken the claim.",
      },
      {
        question: "How long do I have to reply to a legal notice?",
        answer:
          "The notice will state a period, commonly fifteen or thirty days. Unless the notice is one the law requires, that period is the sender's demand rather than a legal deadline — but replying within it is almost always better than replying after proceedings have started.",
      },
      {
        question: "Can I reply to a legal notice myself?",
        answer:
          "There is no requirement that an advocate sends it. Whether you should is a different question: the reply is admissible, admissions in it are hard to withdraw, and for anything of value the drafting is worth doing properly.",
      },
      {
        question: "Does replying to a legal notice admit anything?",
        answer:
          "Only what the reply actually says. A carefully drafted reply denies what is disputed and explains what is incomplete without conceding liability. A carelessly drafted one can concede a great deal, which is the main risk of replying in haste.",
      },
    ],
    relatedFormats: ["reply-to-legal-notice-format", "legal-notice-builder-delayed-possession-format"],
    relatedSubServices: ["legal-notice-breach-of-contract"],
  },

  // ─────────────────────────────────────────────────── Arbitration
  {
    slug: "arbitration-process-india-guide",
    title: "Arbitration in India — From Clause to Award",
    seoTitle: "Arbitration Process in India",
    h1: "Arbitration in India: From Clause to Award",
    shortTitle: "The arbitration process",
    metaDescription:
      "The complete arbitration process in India — the clause, the notice, appointing the tribunal, interim relief, the award, and the limited grounds to challenge it.",
    keywords: [
      "arbitration process in India",
      "how arbitration works India",
      "section 11 arbitrator appointment",
      "section 9 interim relief",
      "arbitration and conciliation act procedure",
    ],
    icon: "⚖️",
    practiceSlug: "arbitration-alternative-dispute-resolution",
    standfirst:
      "What actually happens between an arbitration clause and an enforceable award.",
    intro: [
      "Arbitration is often chosen for speed and finality and then conducted as though it were litigation, which produces neither. The procedure under the Arbitration and Conciliation Act is deliberately light, and most of what makes an arbitration slow is introduced by the parties rather than imposed by the statute.",
      "This guide follows a domestic commercial arbitration in order: the clause, invoking it, constituting the tribunal, interim protection, the hearing, the award, and the narrow routes to challenge or enforce it.",
      "The most consequential decisions are made at the two ends. A badly drafted clause creates a dispute about the dispute. And the grounds for setting aside an award are deliberately narrow — an award you dislike is usually an award you are stuck with.",
    ],
    whoThisIsFor: [
      "A business with a contract containing an arbitration clause",
      "Anyone who has received or is considering a notice invoking arbitration",
      "A party holding an award and wanting to know what happens next",
    ],
    steps: [
      {
        title: "Check what the arbitration clause actually says",
        detail:
          "The clause governs the number of arbitrators, how they are appointed, the seat, the venue and whether any institution administers the reference. The seat determines which court supervises the arbitration, and it is distinct from the venue where hearings are held — a distinction that produces a surprising amount of litigation.",
      },
      {
        title: "Invoke arbitration by written notice",
        detail:
          "The reference begins with a notice invoking arbitration, identifying the dispute and, where the clause requires it, proposing an arbitrator. The date of this notice matters for limitation, so it should not be left late.",
      },
      {
        title: "Constitute the tribunal",
        detail:
          "If the other side does not cooperate with the appointment mechanism, an application under Section 11 to the appropriate court secures the appointment. The court's enquiry at this stage is confined largely to the existence of the arbitration agreement.",
      },
      {
        title: "Secure interim protection if assets are at risk",
        detail:
          "Where there is a real risk that assets will be dissipated or the subject matter altered before the award, interim relief can be sought from the court under Section 9 or from the tribunal under Section 17 once constituted. An award against a party with nothing left is worth little, and this is the stage at which that is prevented.",
      },
      {
        title: "Exchange pleadings and documents",
        detail:
          "Statement of claim, statement of defence, any counterclaim, and disclosure of the documents relied on. The statute sets an expectation of expedition and the tribunal controls procedure, so timetables agreed early tend to hold.",
      },
      {
        title: "Evidence and hearing",
        detail:
          "Evidence is usually on affidavit with cross-examination confined to what is genuinely in issue. The tribunal is not bound by the Evidence Act, which allows a much shorter hearing than the equivalent suit — if the parties let it.",
      },
      {
        title: "The award",
        detail:
          "The award must be in writing, reasoned unless the parties agreed otherwise, signed and dated. It is final and binding between the parties, subject only to the narrow challenge below.",
      },
      {
        title: "Challenge, or enforce",
        detail:
          "An application to set aside under Section 34 must be made within three months of receiving the award, extendable by thirty days on sufficient cause and no further. The grounds are narrow and do not include that the tribunal got the merits wrong. Once the challenge period passes or the challenge fails, the award is enforced as a decree.",
      },
    ],
    timeline: [
      {
        stage: "Notice invoking arbitration",
        when: "Day 0",
        note: "Relevant to limitation. The reference is taken to commence on receipt.",
      },
      {
        stage: "Appointment of the tribunal",
        when: "Per the clause, or by Section 11 application",
        note: "Court intervention is needed only where the agreed mechanism fails.",
      },
      {
        stage: "Interim relief",
        when: "Any time before enforcement",
        note: "Section 9 from the court, Section 17 from the tribunal once constituted.",
      },
      {
        stage: "Pleadings complete",
        when: "Within the period the statute contemplates",
        note: "The tribunal sets the timetable.",
      },
      {
        stage: "Award",
        when: "Within the statutory period from completion of pleadings",
        note: "Extendable by consent and, beyond that, by the court.",
      },
      {
        stage: "Section 34 challenge",
        when: "Within 3 months of receipt of the award",
        note: "Extendable by 30 days on sufficient cause, and not beyond.",
      },
    ],
    mistakes: [
      "Treating seat and venue as the same thing. The seat fixes which court supervises the arbitration; getting it wrong can mean years of litigation about jurisdiction.",
      "Leaving the notice invoking arbitration until limitation is nearly exhausted.",
      "Not seeking interim protection where assets are plainly at risk, and winning an award against an empty shell.",
      "Running the arbitration like a suit — exhaustive pleadings, every witness cross-examined — and losing the speed the parties chose arbitration for.",
      "Missing the three-month window under Section 34. It cannot be extended beyond a further thirty days, whatever the reason.",
      "Challenging an award because the tribunal reached the wrong conclusion. That is not a ground, and an unsuccessful challenge simply delays enforcement at the challenger's cost.",
    ],
    statutes: ["Arbitration and Conciliation Act, 1996", "Code of Civil Procedure, 1908"],
    faqs: [
      {
        question: "How long does arbitration take in India?",
        answer:
          "The statute contemplates an award within a defined period from the completion of pleadings, extendable by consent and then by the court. In practice the duration depends far more on how the parties conduct the reference than on the statutory framework.",
      },
      {
        question: "What is the difference between the seat and the venue of arbitration?",
        answer:
          "The seat is the legal home of the arbitration and determines which court exercises supervisory jurisdiction over it. The venue is simply where hearings are physically held. They are frequently the same place, but when a clause names one and not the other the distinction becomes important.",
      },
      {
        question: "Can an arbitration award be challenged?",
        answer:
          "Only on the narrow grounds in Section 34, and only within three months of receiving the award, extendable by thirty days on sufficient cause. Disagreement with the tribunal's conclusion on the merits is not a ground.",
      },
      {
        question: "What happens if the other side will not appoint an arbitrator?",
        answer:
          "An application under Section 11 to the appropriate court secures the appointment. The court's enquiry at that stage is largely confined to whether an arbitration agreement exists.",
      },
      {
        question: "Can I get urgent relief before the tribunal is appointed?",
        answer:
          "Yes. Section 9 allows a party to apply to the court for interim measures before or during the arbitration, and at any time before enforcement of the award. Once the tribunal is constituted, Section 17 gives it comparable powers.",
      },
    ],
    relatedSubServices: [],
  },

  // ─────────────────────────────────────── Enforcing an award
  {
    slug: "enforcing-arbitral-award-india",
    title: "Enforcing an Arbitral Award in India",
    seoTitle: "Enforcing an Arbitral Award",
    h1: "Enforcing an Arbitral Award in India",
    shortTitle: "Enforcing an award",
    metaDescription:
      "You have an award and the other side has not paid. How enforcement works, what the debtor can still do, and how to find assets worth executing against.",
    keywords: [
      "enforcement of arbitral award India",
      "execution of arbitration award",
      "section 36 arbitration act",
      "how to recover arbitration award money",
      "arbitral award enforceable as decree",
    ],
    icon: "🏛️",
    practiceSlug: "arbitration-alternative-dispute-resolution",
    standfirst:
      "Winning the award is the first half. This is the second.",
    intro: [
      "An arbitral award that is not paid is a piece of paper until it is executed. Many successful claimants discover that the real contest begins after the award, and that the time and cost of enforcement can approach that of the arbitration itself.",
      "This guide covers what happens once an award is made and the losing party does not pay: when the award becomes enforceable, what the debtor can still do to resist, how execution proceeds, and the practical question of finding assets.",
      "The important structural point is that an award is enforced as if it were a decree of the court. There is no separate suit to convert it. But the debtor retains one route of resistance — the Section 34 challenge — and how that interacts with enforcement is what most of the delay turns on.",
    ],
    whoThisIsFor: [
      "A party holding an unpaid arbitral award",
      "Anyone facing execution of an award against them",
      "A business weighing whether an award against a particular debtor is worth pursuing",
    ],
    steps: [
      {
        title: "Wait out, or deal with, the challenge period",
        detail:
          "An application to set aside under Section 34 must be made within three months of receipt of the award, extendable by thirty days on sufficient cause. Until that period expires the position is unsettled; once it passes without a challenge, the award is enforceable.",
      },
      {
        title: "Understand that a challenge is not an automatic stay",
        detail:
          "Filing a Section 34 application does not by itself suspend enforcement. The debtor must apply separately for a stay, and the court may impose conditions — commonly security or deposit. This is a significant change from the older position and it materially improves the creditor's hand.",
      },
      {
        title: "Identify assets before filing execution",
        detail:
          "Execution is only as good as the assets you can point the court at. Bank accounts, immovable property, receivables owed to the debtor by third parties, plant and equipment, shareholdings. Time spent here before filing is worth more than time spent afterwards.",
      },
      {
        title: "File execution in the right court",
        detail:
          "An award is enforced as a decree under the Code of Civil Procedure. Execution can be filed where the assets are, which may not be where the arbitration was seated — a practical advantage where the debtor's property is elsewhere.",
      },
      {
        title: "Choose the mode of execution",
        detail:
          "Attachment of bank accounts, attachment and sale of property, garnishee proceedings against money owed to the debtor by others, or appointment of a receiver. Garnishee proceedings are frequently the fastest where the debtor is itself owed money by identifiable third parties.",
      },
      {
        title: "Deal with resistance",
        detail:
          "Common tactics include disputing service, objecting to the executing court's jurisdiction, and third-party claims that attached property belongs to someone else. These are dealt with within the execution and rarely defeat it, but they take time.",
      },
      {
        title: "Consider insolvency where the debtor is a company",
        detail:
          "Sometimes, but it is not a recovery mechanism. An unsatisfied award evidencing an undisputed operational debt may support a petition under the Insolvency and Bankruptcy Code. The leverage of that threat is often greater than the realistic recovery from the process, and it should be used deliberately rather than reflexively.",
      },
    ],
    mistakes: [
      "Assuming a Section 34 challenge automatically suspends enforcement. It does not — the debtor must obtain a stay, and conditions can be imposed.",
      "Filing execution without identifying assets, and then conducting the search through the court at far greater cost.",
      "Executing where the arbitration was seated rather than where the assets are.",
      "Overlooking garnishee proceedings, which are often the fastest route where the debtor has receivables.",
      "Letting enforcement drift while the debtor reorganises its assets. Delay is the debtor's principal remedy.",
      "Using an insolvency petition as a first resort, when the underlying debt is genuinely disputed and the petition will fail.",
    ],
    statutes: [
      "Arbitration and Conciliation Act, 1996",
      "Code of Civil Procedure, 1908",
      "Insolvency and Bankruptcy Code, 2016",
    ],
    faqs: [
      {
        question: "How is an arbitral award enforced in India?",
        answer:
          "An award is enforced as if it were a decree of the court, under the Code of Civil Procedure. There is no separate suit needed to convert it. Execution is filed and the usual modes — attachment, sale, garnishee proceedings, receivership — are available.",
      },
      {
        question: "Does a Section 34 challenge stop enforcement of the award?",
        answer:
          "Not automatically. The party challenging must apply separately for a stay of enforcement, and the court may grant it on conditions such as deposit or security. Merely filing the application does not suspend the award.",
      },
      {
        question: "Where should execution of an arbitral award be filed?",
        answer:
          "Execution can be filed in the court within whose jurisdiction the debtor's assets are located, which need not be the seat of the arbitration. Where the debtor's property is in another state, this is a practical advantage.",
      },
      {
        question: "How long does enforcement of an award take?",
        answer:
          "It depends almost entirely on whether the award is challenged and on how readily assets can be identified and attached. An unchallenged award against a debtor with a known bank account is a different exercise from a challenged award against a debtor whose assets must be traced.",
      },
      {
        question: "Can I use insolvency proceedings to enforce an award?",
        answer:
          "Sometimes, but it is not a recovery mechanism. An unsatisfied award evidencing an undisputed operational debt may support a petition under the Insolvency and Bankruptcy Code. It is a powerful lever, but it is not a recovery mechanism in itself and is inappropriate where the debt is genuinely disputed.",
      },
    ],
    relatedSubServices: ["execution-enforcement-of-decrees", "operational-creditor-petition"],
  },

  // ───────────────────────────────────────────────────── Employment
  {
    slug: "employee-termination-rights-india",
    title: "Termination of Employment — An Employee's Rights",
    seoTitle: "Employee Termination Rights",
    h1: "Termination of Employment: An Employee's Rights",
    shortTitle: "Termination rights",
    metaDescription:
      "What an employer must do before terminating, what you are owed on exit, how long you have to challenge it, and where the claim is filed.",
    keywords: [
      "wrongful termination India",
      "employee rights on termination",
      "notice period termination India",
      "illegal termination remedy",
      "labour court termination case",
    ],
    icon: "👤",
    serviceSlug: "labour-court-employment-disputes",
    standfirst:
      "What a lawful termination requires, what you are owed either way, and the deadline on challenging it.",
    intro: [
      "Termination disputes in India turn on two separate questions that are often confused. The first is whether the termination was procedurally valid — whether the employer did what the law and the contract required before ending the employment. The second is what the employee is owed on exit, which is largely independent of the first.",
      "An employee can be lawfully terminated and still be owed a significant sum. An employee can also be paid everything due and still have a claim, if the process was defective.",
      "This guide separates the two, sets out the remedies and where they are pursued, and flags the time limits. It is written for the employee, but the same framework tells an employer what a defensible termination requires.",
    ],
    whoThisIsFor: [
      "An employee who has been terminated or asked to resign",
      "Anyone who has received a show cause notice before dismissal",
      "An employer wanting to understand what a defensible process looks like",
    ],
    steps: [
      {
        title: "Establish your category",
        detail:
          "The protections available depend heavily on whether you fall within the definition of a workman under the industrial law, which turns on the nature of the duties rather than the job title or the salary. Managerial and supervisory roles above a threshold generally fall outside it, and are governed by the contract and the shops and establishments legislation instead.",
      },
      {
        title: "Check whether the required process was followed",
        detail:
          "Where termination is for misconduct, a fair process ordinarily requires a charge sheet or show cause notice, an opportunity to respond, and in serious cases a domestic enquiry. Termination without any process is the most common ground on which a dismissal is set aside.",
      },
      {
        title: "Check notice and the terms of the contract",
        detail:
          "The contract will specify a notice period or pay in lieu. Where the employment is covered by retrenchment provisions, statutory notice and compensation requirements apply in addition and cannot be contracted out of.",
      },
      {
        title: "Compute what is owed on exit",
        detail:
          "Unpaid salary to the last working day, pay in lieu of notice where applicable, accrued and unused leave encashment, gratuity where the qualifying service is complete, bonus where payable, and the provident fund balance. These are due whether or not the termination is challenged.",
      },
      {
        title: "Respond to a show cause notice carefully if one is issued",
        detail:
          "The reply is the employee's main opportunity to put their version on record before a decision is taken, and it will be read at every later stage. It should answer the specific charges rather than argue generally about fairness.",
      },
      {
        title: "Raise the dispute within time",
        detail:
          "A dispute about termination is ordinarily raised before the conciliation officer and, if unresolved, proceeds to the labour court or tribunal. Limitation applies, and long delay in raising the dispute weighs against relief even where the termination was bad.",
      },
      {
        title: "Know what the remedies actually are",
        detail:
          "Where a termination is held bad, relief may include reinstatement, with or without back wages, or compensation in lieu of reinstatement. Compensation is increasingly the practical outcome, particularly where the employment relationship has broken down or significant time has passed.",
      },
    ],
    checklist: [
      {
        group: "Documents to secure immediately",
        items: [
          "Appointment letter and any subsequent revisions",
          "The termination letter or resignation acceptance",
          "Any show cause notice, charge sheet and your reply",
          "Salary slips for the last twelve months",
          "Attendance and leave records",
          "Appraisal records, particularly where misconduct or performance is alleged",
        ],
      },
      {
        group: "Dues to compute",
        items: [
          "Unpaid salary to the last working day",
          "Notice pay, where notice was not given",
          "Leave encashment for accrued and unused leave",
          "Gratuity, where the qualifying period of service is complete",
          "Statutory bonus, where payable",
          "Provident fund balance and the employer's contribution",
        ],
      },
    ],
    mistakes: [
      "Signing a resignation letter under pressure. A resignation is far harder to challenge than a termination, which is precisely why it is often asked for.",
      "Not replying to a show cause notice, or replying in general terms without answering the specific charges.",
      "Accepting a full and final settlement without reading what it says about waiving claims.",
      "Assuming unpaid dues depend on winning the termination challenge. They are owed either way.",
      "Delaying the dispute. Limitation applies and long delay counts against relief.",
      "Treating the job title as determinative of whether the industrial protections apply. It is the nature of the duties that matters.",
    ],
    statutes: [
      "Industrial Disputes Act, 1947",
      "Payment of Gratuity Act, 1972",
      "Payment of Wages Act, 1936",
      "Industrial Employment (Standing Orders) Act, 1946",
    ],
    faqs: [
      {
        question: "Can an employer terminate without notice in India?",
        answer:
          "Only where the contract or the applicable standing orders permit it, typically for proven misconduct following a fair process. Otherwise notice or pay in lieu is required, and where retrenchment provisions apply there are additional statutory requirements that cannot be contracted out of.",
      },
      {
        question: "What am I owed when my employment is terminated?",
        answer:
          "Unpaid salary to the last working day, notice pay where notice was not given, encashment of accrued leave, gratuity if your qualifying service is complete, statutory bonus where payable, and your provident fund balance. These are owed whether or not you challenge the termination.",
      },
      {
        question: "How long do I have to challenge a wrongful termination?",
        answer:
          "Limitation applies to raising an industrial dispute, and the position varies with the forum and the nature of the claim. Beyond the formal limit, long delay in raising the dispute is itself held against the employee, so it should be raised promptly.",
      },
      {
        question: "Will I get my job back if the termination was illegal?",
        answer:
          "Sometimes. Reinstatement is a possible remedy, with or without back wages, but compensation in lieu of reinstatement is increasingly the practical outcome — particularly where significant time has passed or the relationship has broken down.",
      },
      {
        question: "Should I sign a full and final settlement?",
        answer:
          "Read what it says first. Settlements commonly include a waiver of all claims, which can extinguish a termination challenge you have not yet decided whether to bring. Accepting the undisputed dues is a different thing from signing a general release.",
      },
    ],
    relatedNotices: ["termination-show-cause-reply", "labour-commissioner-conciliation-notice"],
    relatedFormats: ["employee-reply-termination-letter-format", "legal-notice-employer-unpaid-dues-format"],
    relatedSubServices: ["wrongful-termination-claim", "unpaid-salary-full-final-settlement"],
  },

  // ───────────────────────────────────────── Gratuity / PF / ESI
  {
    slug: "gratuity-pf-esi-claim-guide",
    title: "Gratuity, PF and ESI — What You Are Owed",
    seoTitle: "Gratuity, PF and ESI Claims",
    h1: "Gratuity, PF and ESI: What You Are Owed and How to Claim",
    shortTitle: "Gratuity, PF and ESI",
    metaDescription:
      "Who qualifies for gratuity, how it is calculated, what happens if an employer refuses, and how provident fund and ESI claims are pursued.",
    keywords: [
      "gratuity eligibility India",
      "gratuity calculation",
      "employer not paying gratuity",
      "PF withdrawal dispute",
      "controlling authority gratuity claim",
    ],
    icon: "💼",
    serviceSlug: "labour-court-employment-disputes",
    standfirst:
      "Three separate entitlements, three separate routes, and what to do when an employer simply does not pay.",
    intro: [
      "Gratuity, provident fund and employees' state insurance are distinct entitlements under distinct statutes with distinct enforcement routes. Employees frequently pursue them together and through the wrong channel, which is why claims stall.",
      "This guide separates them: who qualifies for each, how gratuity is calculated, what the employer's obligations are, and what to do when an employer withholds payment — which, in the case of gratuity, happens more often than it should.",
      "The practical point about gratuity in particular: it is a statutory entitlement, not a discretionary payment. An employer who withholds it without a lawful basis is liable for interest on the delayed amount, and the enforcement route does not require a civil suit.",
    ],
    whoThisIsFor: [
      "An employee leaving or who has left and has not been paid gratuity",
      "Anyone having difficulty withdrawing or transferring a provident fund balance",
      "An employer wanting to understand the obligations and the exposure for delay",
    ],
    steps: [
      {
        title: "Gratuity: check whether you qualify",
        detail:
          "Gratuity is payable on termination of employment after a qualifying period of continuous service, to employees of establishments to which the Act applies. The qualifying period is relaxed where employment ends by death or disablement.",
      },
      {
        title: "Gratuity: understand the calculation",
        detail:
          "The entitlement is based on last drawn wages and the number of completed years of service, computed according to the formula in the Act and subject to the statutory ceiling. Last drawn wages for this purpose has a defined meaning and is not the same as total cost to company.",
      },
      {
        title: "Gratuity: apply to the employer in writing",
        detail:
          "The employee applies within the prescribed period of becoming eligible. The employer is obliged to determine the amount and pay it within the statutory period, and this obligation arises whether or not the employee applies.",
      },
      {
        title: "Gratuity: if it is not paid, go to the controlling authority",
        detail:
          "Where gratuity is not paid, the claim is made to the controlling authority appointed under the Act rather than to a civil court. The authority can direct payment with interest for the period of delay, and its direction is recoverable as arrears of land revenue.",
      },
      {
        title: "Provident fund: check the contribution record first",
        detail:
          "Most PF disputes are not refusals but failures — the employer deducted the employee's contribution and did not deposit it, or did not file correctly. The passbook and the contribution record show which. Non-deposit of a deducted contribution is a serious default and is pursued differently from a procedural error.",
      },
      {
        title: "Provident fund: use the right route for the problem",
        detail:
          "Withdrawal and transfer are handled through the provident fund organisation's own processes. Where the employer has failed to deposit, or where service details are wrong and the employer will not correct them, the matter is escalated to the regional office rather than resolved through the portal.",
      },
      {
        title: "ESI: establish coverage and then claim the benefit",
        detail:
          "Employees' state insurance covers employees of covered establishments below the wage threshold and provides medical, sickness, maternity, disablement and dependants' benefits. Claims are made against the corporation, and the common obstacle is an employer who has not registered the employee or not paid contributions.",
      },
    ],
    mistakes: [
      "Treating gratuity as discretionary or as something that can be forfeited for leaving without notice. Forfeiture is permitted only on narrow statutory grounds.",
      "Calculating gratuity on cost to company rather than on wages as defined in the Act.",
      "Filing a civil suit for gratuity instead of applying to the controlling authority, which is faster and purpose-built.",
      "Not claiming interest on delayed gratuity. It is payable for the period of delay and is frequently overlooked.",
      "Assuming a provident fund balance shown in the passbook has actually been deposited. Deduction and deposit are different events.",
      "Signing a full and final settlement that purports to waive statutory entitlements, which in several respects cannot be validly waived.",
    ],
    statutes: ["Payment of Gratuity Act, 1972", "Payment of Wages Act, 1936"],
    faqs: [
      {
        question: "Who is eligible for gratuity in India?",
        answer:
          "An employee of an establishment covered by the Payment of Gratuity Act who has completed the qualifying period of continuous service, payable on resignation, retirement, superannuation or termination. The qualifying period requirement is relaxed where employment ends because of death or disablement.",
      },
      {
        question: "Can an employer refuse to pay gratuity?",
        answer:
          "Only on the narrow grounds the Act permits, principally where the employment was terminated for specified misconduct, and then only to the extent allowed. Withholding gratuity because an employee left without serving notice, or because of a general dispute, is not a lawful basis.",
      },
      {
        question: "What do I do if my employer does not pay gratuity?",
        answer:
          "Apply in writing to the employer, and if payment is not made, make a claim to the controlling authority appointed under the Act. The authority can direct payment together with interest for the delay, and the direction is recoverable as arrears of land revenue. A civil suit is not the route.",
      },
      {
        question: "Is gratuity calculated on basic salary or CTC?",
        answer:
          "On wages as defined in the Act — which is based on last drawn wages and does not mean total cost to company. Employers and employees frequently arrive at very different figures because they are using different bases.",
      },
      {
        question: "My employer deducted PF but did not deposit it. What can I do?",
        answer:
          "Deduction without deposit is a serious default and distinct from an administrative error. The contribution record and passbook will show it. The matter is escalated to the regional provident fund office, which has recovery and prosecution powers against the employer.",
      },
    ],
    relatedSubServices: ["gratuity-pf-esi-disputes", "unpaid-salary-full-final-settlement"],
  },

  // ───────────────────────────────────────────────── Trade licence
  {
    slug: "trade-licence-delhi-ncr-guide",
    title: "Trade Licence in Delhi NCR — Which Licence, Which Authority",
    seoTitle: "Trade Licence in Delhi NCR",
    h1: "Trade Licence in Delhi NCR: Which Licence, Which Authority",
    shortTitle: "Trade licence guide",
    metaDescription:
      "Which registrations a business actually needs in Delhi NCR, which authority issues each, and why the answer changes between Delhi, Gurgaon and Noida.",
    keywords: [
      "trade licence Delhi",
      "shops and establishment registration Delhi",
      "business licence Delhi NCR",
      "MCD trade licence",
      "which licence does my business need",
    ],
    icon: "📋",
    serviceSlug: "trade-licence-business-registration",
    standfirst:
      "The registrations most businesses actually need, and the authority that issues each in your city.",
    intro: [
      "Businesses in Delhi NCR routinely hold the wrong set of registrations — some they do not need, and not the ones they do. The confusion is understandable: the requirements depend on what the business does, where its premises are, how many people it employs, and which municipal body has jurisdiction, and all four change the answer.",
      "This guide sets out the registrations a typical business needs, which authority issues each, and where the position differs across Delhi, Gurgaon and Noida. It is written for someone setting up, or for a business discovering during a compliance check that something is missing.",
      "The thing worth knowing at the outset is that jurisdiction in NCR is not intuitive. Businesses eleven kilometres apart across the Delhi–UP border answer to entirely different authorities for the same activity, and Noida is not governed by a municipal corporation at all.",
    ],
    whoThisIsFor: [
      "A business setting up premises in Delhi NCR",
      "Anyone who has discovered a registration is missing during a check or an audit",
      "A business relocating across the Delhi, Haryana or UP boundary",
    ],
    steps: [
      {
        title: "Establish which authority has jurisdiction over your premises",
        detail:
          "This is the first question and it determines nearly everything else. Delhi premises fall under the relevant municipal corporation or the NDMC depending on the area. Gurgaon falls under the Municipal Corporation of Gurugram. Noida premises are regulated by the Noida Authority rather than a municipal corporation, and the Authority's own allotment and use conditions govern what may operate on a plot.",
      },
      {
        title: "Register under the shops and establishments legislation",
        detail:
          "Almost every commercial establishment needs this, and it is state-specific — Delhi, Haryana and Uttar Pradesh each have their own legislation and their own portal. It governs working hours, leave, and conditions of employment, and is usually the first registration a new establishment obtains.",
      },
      {
        title: "Obtain a trade licence where the activity requires one",
        detail:
          "A trade licence is activity-specific rather than universal. Food, hospitality, manufacturing, storage of certain goods and trades affecting public health typically require one; many service businesses do not. The municipal body issues it and the categories are set locally.",
      },
      {
        title: "Add the activity-specific licences",
        detail:
          "Food businesses need a registration or licence under the food safety legislation, with the category depending on turnover. Manufacturing may need a factory licence and a fire no-objection certificate. Activities with environmental impact need consent from the state pollution control board.",
      },
      {
        title: "Register for the employment-related obligations as thresholds are crossed",
        detail:
          "Provident fund and employees' state insurance registration become compulsory once the applicable employee thresholds are crossed. These are commonly overlooked by growing businesses, because the obligation arises from headcount rather than from any event the business notices.",
      },
      {
        title: "Keep the renewals diarised",
        detail:
          "Most of these are periodic rather than permanent. Lapsed registrations are typically discovered at the worst moment — during an inspection, a funding diligence, or a tender. Renewal dates belong in a calendar at the point the licence is granted.",
      },
    ],
    checklist: [
      {
        group: "Commonly needed by most establishments",
        items: [
          "Shops and establishments registration for the relevant state",
          "GST registration, where the turnover threshold or the nature of supply requires it",
          "Professional tax registration, where the state levies it",
          "Provident fund and ESI registration, once the employee thresholds are crossed",
        ],
      },
      {
        group: "Activity-specific",
        items: [
          "Trade licence from the municipal body, where the activity is listed",
          "Food safety registration or licence, by turnover category",
          "Factory licence and fire no-objection certificate, for manufacturing",
          "Pollution control board consent to establish and to operate",
          "Signage or advertisement permission, where external signage is displayed",
        ],
      },
      {
        group: "Documents usually required",
        items: [
          "Proof of the premises — ownership documents, or lease with the owner's no-objection",
          "Identity and address proof of the proprietor, partners or directors",
          "Incorporation documents, where the applicant is a company or LLP",
          "Site plan or layout, for licences tied to the premises",
          "Photographs of the premises, for some municipal applications",
        ],
      },
    ],
    mistakes: [
      "Assuming a trade licence is universal. It is activity-specific, and many service businesses do not need one while believing they do.",
      "Applying to the wrong authority after relocating within NCR. The Delhi, Gurgaon and Noida positions are genuinely different.",
      "Treating Noida as though a municipal corporation issues its permissions. The Noida Authority's allotment and use conditions govern instead.",
      "Crossing the provident fund or ESI employee threshold without registering, because nothing external prompts it.",
      "Letting registrations lapse and discovering it during diligence or a tender.",
      "Operating from premises whose permitted use does not cover the activity, which no licence cures.",
    ],
    statutes: ["Companies Act, 2013", "Central Goods and Services Tax Act, 2017"],
    faqs: [
      {
        question: "Does every business need a trade licence in Delhi?",
        answer:
          "No. A trade licence is required for activities the municipal body has listed — typically food, hospitality, manufacturing, storage of certain goods and trades affecting public health. Many service businesses do not need one, though almost all need shops and establishments registration.",
      },
      {
        question: "Which authority issues a trade licence in Gurgaon?",
        answer:
          "The Municipal Corporation of Gurugram, under the Haryana municipal framework. This differs from Delhi, where the relevant municipal corporation or the NDMC issues it depending on the area, and from Noida, where the Noida Authority regulates premises rather than a municipal corporation.",
      },
      {
        question: "What is the difference between a trade licence and shops and establishments registration?",
        answer:
          "Shops and establishments registration is a state registration governing working hours, leave and conditions of employment, and nearly every commercial establishment needs it. A trade licence is a municipal permission for a specific listed activity, and only businesses carrying on such an activity need one.",
      },
      {
        question: "What registrations does a restaurant need in Delhi NCR?",
        answer:
          "Typically shops and establishments registration, a municipal trade or health licence, a food safety registration or licence according to turnover, a fire no-objection certificate, GST registration, and provident fund and ESI registration once the employee thresholds are crossed. Additional permissions apply for liquor, signage and amplified music.",
      },
      {
        question: "What happens if a trade licence lapses?",
        answer:
          "The business is operating without the required permission, which exposes it to penalties and to sealing in serious cases. A lapse is usually discovered during an inspection or a diligence exercise, and renewal after lapse is more involved than renewal in time.",
      },
    ],
    relatedSubServices: [
      "mcd-ndmc-trade-licence",
      "shops-establishment-registration",
      "fssai-licence",
      "factory-licence-fire-noc",
      "dpcc-pollution-consent",
    ],
  },

  // ─────────────────────────────────────────── Money recovery routes
  {
    slug: "money-recovery-options-compared",
    title: "Recovering Money from a Defaulting Customer — The Options Compared",
    seoTitle: "Money Recovery Options Compared",
    h1: "Recovering Money from a Defaulting Customer: The Options Compared",
    shortTitle: "Recovery routes compared",
    metaDescription:
      "Summary suit, arbitration, MSME reference, Section 138 and insolvency — which recovery route fits which debt, and what each one costs in time.",
    keywords: [
      "how to recover money from customer India",
      "summary suit order 37",
      "recovery suit vs arbitration",
      "best way to recover business debt India",
      "legal options to recover payment",
    ],
    icon: "💰",
    serviceSlug: "money-recovery-msme-samadhaan",
    standfirst:
      "Five routes, and the facts that decide which one actually fits your debt.",
    intro: [
      "A business owed money usually has more than one legal route available, and the choice between them matters more than how the chosen route is run. The same debt can take months through one and years through another, and some routes are closed depending on facts the creditor may not have thought relevant — whether the debt is documented, whether the contract has an arbitration clause, whether the creditor is a registered micro or small enterprise.",
      "This guide compares the realistic options, sets out what each requires, and identifies the facts that determine which is open to you. It is written for a business deciding what to do about an unpaid invoice.",
      "The general principle: the fastest routes are the ones where the debt is documented and the defence is weak. If you hold a written contract, invoices and an acknowledgement, you have options that a creditor relying on an oral arrangement does not.",
    ],
    whoThisIsFor: [
      "A business with unpaid invoices deciding how to proceed",
      "Anyone who has sent a demand and had no response",
      "A creditor weighing the cost of recovery against the amount owed",
    ],
    steps: [
      {
        title: "Summary suit under Order 37",
        detail:
          "Available for debts arising on a written contract, a bill of exchange or a written enforceable demand. The defendant cannot defend as of right — leave to defend must be sought and is granted only where a triable issue is shown. Where the debt is documented and the defence thin, this is usually the fastest civil route.",
      },
      {
        title: "Arbitration under the contract",
        detail:
          "If the contract contains an arbitration clause, this is generally the route you must take; a suit is liable to be referred to arbitration on the other side's application. Speed depends heavily on how the reference is conducted, and the award is enforced as a decree.",
      },
      {
        title: "MSME Samadhaan reference",
        detail:
          "Open only to a registered micro or small enterprise, and only where the registration was in place at the time of supply. Where available it is often the best route: conciliation then arbitration before a statutory council, compound interest at three times the bank rate, and a pre-deposit required of a buyer who challenges the award.",
      },
      {
        title: "Section 138 prosecution",
        detail:
          "Available where a cheque has been dishonoured and the statutory deadlines have been met. It is a criminal remedy for dishonour rather than a recovery mechanism, but the pressure it creates is substantial and interim compensation may be ordered during the trial. It can run alongside a civil claim.",
      },
      {
        title: "Insolvency petition under the Code",
        detail:
          "Where the debtor is a corporate entity and the operational debt is undisputed and above the statutory threshold. The leverage is considerable because the consequences for the debtor are severe. It is wholly inappropriate where the debt is genuinely disputed — the petition will fail and may attract costs.",
      },
      {
        title: "Ordinary civil suit",
        detail:
          "The fallback where no faster route is open — an undocumented debt, no arbitration clause, no dishonoured cheque, no MSME registration. Slower than the alternatives, which is the reason to establish whether any of them apply first.",
      },
    ],
    checklist: [
      {
        group: "Facts that determine which routes are open",
        items: [
          "Is the debt evidenced by a written contract or a written acknowledgement?",
          "Does the contract contain an arbitration clause?",
          "Was the creditor registered as a micro or small enterprise when the supply was made?",
          "Has a cheque been issued and dishonoured, and are the statutory periods still running?",
          "Is the debtor a company or LLP, and is the debt genuinely undisputed?",
          "Is the claim within limitation?",
        ],
      },
      {
        group: "Evidence to assemble before choosing",
        items: [
          "Purchase orders, contract and invoices",
          "Proof of delivery or performance",
          "Ledger and statement of account",
          "Any written acknowledgement of the debt",
          "Correspondence showing the demand and the response",
        ],
      },
    ],
    mistakes: [
      "Filing an ordinary suit when the debt is documented and a summary suit was available, giving the defendant a full defence they did not have to be granted.",
      "Overlooking MSME registration, which can convert an ordinary recovery into a statutory reference with punitive interest.",
      "Filing a civil suit where the contract has an arbitration clause, and losing time to a referral application.",
      "Using an insolvency petition where the debt is genuinely disputed. It will fail and it signals desperation.",
      "Letting limitation run while negotiating. A written acknowledgement of the debt can extend it; an oral assurance does not.",
      "Choosing the route by cost of filing rather than by how quickly it produces money.",
    ],
    statutes: [
      "Code of Civil Procedure, 1908",
      "Arbitration and Conciliation Act, 1996",
      "Micro, Small and Medium Enterprises Development Act, 2006",
      "Negotiable Instruments Act, 1881",
      "Insolvency and Bankruptcy Code, 2016",
      "Limitation Act, 1963",
    ],
    faqs: [
      {
        question: "What is the fastest way to recover money legally in India?",
        answer:
          "It depends on the facts. For a registered micro or small enterprise, an MSME Samadhaan reference is usually fastest and carries punitive interest. For a documented debt with no arbitration clause, a summary suit under Order 37 is generally quicker than an ordinary suit because the defendant must seek leave to defend.",
      },
      {
        question: "What is a summary suit under Order 37?",
        answer:
          "A procedure for debts arising on a written contract, a bill of exchange or a written enforceable demand, in which the defendant has no right to defend. They must apply for leave to defend and will only get it by showing a triable issue, which makes the procedure considerably faster where the defence is weak.",
      },
      {
        question: "Can I file a cheque bounce case and a recovery suit at the same time?",
        answer:
          "Yes. The Section 138 prosecution is a criminal remedy for dishonour of the instrument and a civil suit recovers the debt. They are distinct remedies and can run in parallel.",
      },
      {
        question: "Should I file an insolvency petition to recover money?",
        answer:
          "Only where the debtor is a corporate entity, the operational debt is genuinely undisputed and it exceeds the statutory threshold. It is a powerful lever but not a recovery mechanism, and a petition on a disputed debt will be rejected.",
      },
      {
        question: "How long do I have to file a recovery claim?",
        answer:
          "Limitation generally runs three years from the date the debt became due, subject to the detailed provisions of the Limitation Act. A written acknowledgement of the debt within that period can give a fresh start, which is why acknowledgements in writing are worth obtaining during negotiation.",
      },
    ],
    relatedSubServices: ["execution-enforcement-of-decrees", "section-138-complaint-filing-trial"],
    relatedFormats: ["legal-notice-money-recovery-format", "msme-samadhaan-application-format"],
  },

  // ───────────────────────────────────────────── ROC compliance
  {
    slug: "roc-annual-compliance-calendar",
    title: "ROC Annual Compliance — The Calendar for a Private Limited Company",
    seoTitle: "ROC Annual Compliance Calendar",
    h1: "ROC Annual Compliance: The Calendar for a Private Limited Company",
    shortTitle: "ROC compliance calendar",
    metaDescription:
      "Every annual filing a private limited company must make, what each one covers, and what happens when a filing is missed or a company is struck off.",
    keywords: [
      "ROC annual compliance",
      "private limited company annual filing",
      "AOC-4 MGT-7 filing",
      "DIR-3 KYC",
      "company struck off revival",
    ],
    icon: "📆",
    serviceSlug: "company-registration-roc-compliance",
    standfirst:
      "What a company must file every year, what it costs to miss one, and how a struck-off company is revived.",
    intro: [
      "Annual compliance is the obligation most newly incorporated companies underestimate. Incorporation is a single event; compliance is a recurring calendar, and the penalties for missing filings accrue daily rather than as a fixed fine. A dormant company with no revenue still has to file.",
      "This guide sets out the annual obligations of a private limited company, what each filing covers, and the consequences of default — including what happens when a company is struck off the register and how it can be revived.",
      "The point most often missed: director disqualification. Persistent failure to file can disqualify the directors personally, and the disqualification follows them to other companies. The exposure is not limited to the defaulting company.",
    ],
    whoThisIsFor: [
      "A newly incorporated company setting up its compliance calendar",
      "A company that has missed filings and wants to understand the exposure",
      "Anyone dealing with a company that has been struck off",
    ],
    steps: [
      {
        title: "Appoint the first auditor and hold the board meetings",
        detail:
          "The first auditor is appointed within a defined period of incorporation. Board meetings must be held at the prescribed minimum frequency through the year, with the prescribed maximum gap between them, and minutes maintained.",
      },
      {
        title: "Hold the annual general meeting",
        detail:
          "The AGM must be held within the period prescribed after the close of the financial year, and the accounts laid before it. The dates of the AGM drive the deadlines for the annual filings that follow it.",
      },
      {
        title: "File the financial statements",
        detail:
          "The audited financial statements are filed with the Registrar within the prescribed period of the AGM, together with the board's report, the auditor's report and the required attachments.",
      },
      {
        title: "File the annual return",
        detail:
          "The annual return sets out the company's shareholding, directors, changes during the year and other prescribed particulars, and is filed within the prescribed period of the AGM.",
      },
      {
        title: "Complete director KYC annually",
        detail:
          "Every person holding a director identification number must complete the annual KYC filing. Failure deactivates the DIN, which prevents the director from signing any filing for any company until it is reactivated with a fee.",
      },
      {
        title: "Maintain the statutory registers and records",
        detail:
          "Registers of members, directors and charges, minutes of board and general meetings, and the books of account must be maintained and kept at the registered office or such other place as is notified.",
      },
      {
        title: "File event-based returns as they arise",
        detail:
          "Separate from the annual cycle: changes in directors, allotment of shares, creation or satisfaction of charges, change of registered office and alteration of the memorandum or articles each have their own form and their own deadline running from the event.",
      },
    ],
    mistakes: [
      "Assuming a dormant company with no revenue need not file. The obligation arises from the company existing, not from it trading.",
      "Letting a director's KYC lapse, deactivating the DIN and blocking every filing that director must sign.",
      "Treating late-filing fees as a fixed penalty. They accrue per day and become substantial over a year.",
      "Overlooking event-based filings, whose deadlines run from the event rather than from the year end.",
      "Not appreciating that persistent default can disqualify directors personally, and that the disqualification follows them to other companies.",
      "Letting a company be struck off rather than closing it properly, and discovering the consequences when a bank account or a property is involved.",
    ],
    statutes: ["Companies Act, 2013", "Limited Liability Partnership Act, 2008"],
    faqs: [
      {
        question: "What are the annual compliance requirements for a private limited company?",
        answer:
          "Holding the required board meetings and the annual general meeting, getting the accounts audited, filing the financial statements and the annual return with the Registrar within the prescribed periods after the AGM, completing annual director KYC, and maintaining the statutory registers and books of account.",
      },
      {
        question: "Does a dormant company with no business still have to file?",
        answer:
          "Yes. The obligation arises from the company's existence rather than from its activity. A company with no revenue still files its financial statements and annual return, and its directors still complete KYC.",
      },
      {
        question: "What happens if a company does not file its annual returns?",
        answer:
          "Late-filing fees accrue, typically on a per-day basis, and can become substantial. Persistent default exposes the company and its officers to penalties, can lead to the company being struck off the register, and can disqualify the directors personally from acting as directors of any company.",
      },
      {
        question: "Can a struck-off company be revived?",
        answer:
          "Yes, by application to the National Company Law Tribunal for restoration of the name to the register, within the period the Act allows. Restoration is generally accompanied by directions to complete the outstanding filings and pay the fees that were avoided.",
      },
      {
        question: "What is DIR-3 KYC and what happens if it is missed?",
        answer:
          "It is the annual KYC filing required of every holder of a director identification number. If it is missed the DIN is deactivated, and the director cannot sign any filing for any company until it is reactivated on payment of a fee.",
      },
    ],
    relatedSubServices: [
      "annual-roc-filing-dir-3-kyc",
      "company-strike-off-revival-nclt",
      "private-limited-company-registration",
    ],
  },

  // ─────────────────────────────── GST registration cancellation
  {
    slug: "gst-registration-cancellation-revocation-guide",
    title: "GST Registration Cancelled — How to Get It Back",
    seoTitle: "GST Cancellation and Revocation",
    h1: "GST Registration Cancelled: How to Get It Back",
    shortTitle: "GST cancellation revival",
    metaDescription:
      "Why GST registrations get cancelled, how to reply to a REG-17 notice before it happens, and how revocation works once cancellation has been ordered.",
    keywords: [
      "GST registration cancelled",
      "REG-17 reply",
      "GST revocation of cancellation",
      "GST registration restore",
      "suo moto cancellation GST",
    ],
    icon: "🔄",
    serviceSlug: "gst-notice-reply",
    standfirst:
      "Stopping a cancellation before it happens, and reversing one that already has.",
    intro: [
      "Cancellation of a GST registration stops a business trading in any practical sense. Invoices cannot be issued with tax, customers will not deal with an unregistered supplier for input credit reasons, and the e-way bill system becomes unavailable. It is among the most commercially damaging things a tax authority can do, and it frequently follows from a sequence of missed filings rather than from any deliberate default.",
      "This guide covers both halves of the problem: responding to a cancellation notice before an order is passed, which is much the easier exercise, and seeking revocation after cancellation has been ordered.",
      "The structural point is that the two stages have different standards and different time limits. Replying to a REG-17 is answering a proposal. Revocation is asking the department to undo a completed act, and it requires the default to have been cured first.",
    ],
    whoThisIsFor: [
      "A business that has received a REG-17 cancellation notice",
      "A business whose registration has already been cancelled",
      "Anyone who cancelled voluntarily and now needs to be registered again",
    ],
    steps: [
      {
        title: "Identify why cancellation is proposed",
        detail:
          "The notice states the ground. Common grounds include continuous failure to file returns, non-commencement of business within the period after registration, issuing invoices without supply, and obtaining registration by fraud or misstatement. The ground determines how serious the position is and what the reply must address.",
      },
      {
        title: "Reply within the period stated, in the prescribed form",
        detail:
          "The reply is filed through the portal against the notice reference, within the period stated on its face. A reply that only promises future compliance, without curing the default, is rarely enough.",
      },
      {
        title: "Cure the default before or with the reply",
        detail:
          "Where the ground is non-filing, the most effective reply is the filings themselves. Filing the outstanding returns with the tax, interest and late fees, and then showing that in the reply, addresses the ground directly rather than asking for indulgence.",
      },
      {
        title: "Ask for a personal hearing",
        detail:
          "Request a hearing in the reply. An order passed where no hearing was sought is harder to challenge afterwards, and the hearing is often where a cancellation is avoided.",
      },
      {
        title: "If cancellation is ordered, apply for revocation in time",
        detail:
          "An application for revocation must be made within the period prescribed from service of the cancellation order, with provision for extension by the specified authorities. The time limits here are strict and the application is the primary remedy.",
      },
      {
        title: "File every outstanding return before applying",
        detail:
          "Revocation where cancellation was for non-filing requires the outstanding returns to be filed and the tax, interest, penalty and late fee paid. An application made before the defaults are cured will not succeed.",
      },
      {
        title: "If the revocation window has closed, consider appeal",
        detail:
          "Where the period for revocation has expired, an appeal against the cancellation order is the remaining route, subject to its own limitation and pre-deposit requirements. Fresh registration is sometimes possible but it does not restore the old registration or the credit attached to it.",
      },
    ],
    mistakes: [
      "Replying to a REG-17 with a promise to file rather than with the filings themselves.",
      "Not asking for a personal hearing, and losing the best opportunity to avoid the order.",
      "Letting the revocation window pass while assembling the returns. The returns can be filed in parallel with watching the deadline.",
      "Applying for revocation before curing the defaults, so the application fails on its own terms.",
      "Taking a fresh registration instead of reviving the old one, and losing the input tax credit and the continuity attached to it.",
      "Continuing to issue tax invoices after cancellation, which creates a separate and more serious problem.",
    ],
    statutes: [
      "Central Goods and Services Tax Act, 2017",
      "Central Goods and Services Tax Rules, 2017",
    ],
    faqs: [
      {
        question: "Why would a GST registration be cancelled?",
        answer:
          "The most common ground is continuous failure to file returns. Others include not commencing business within the period after registration, issuing invoices without an underlying supply, contravention of specified provisions, and obtaining registration by fraud or misstatement.",
      },
      {
        question: "How do I get a cancelled GST registration back?",
        answer:
          "By applying for revocation within the period prescribed from service of the cancellation order. Where the cancellation was for non-filing, the outstanding returns must be filed and the tax, interest, penalty and late fee paid before the application can succeed.",
      },
      {
        question: "What should I do when I receive a REG-17 notice?",
        answer:
          "Identify the ground stated, cure the default if you can — usually by filing the outstanding returns — reply through the portal within the period stated, and ask for a personal hearing. Curing the default is far more effective than promising to.",
      },
      {
        question: "Can I just take a new GST registration instead of reviving the old one?",
        answer:
          "Sometimes, but it is rarely the better course. A fresh registration does not restore the input tax credit attached to the old one, does not resolve the defaults that caused the cancellation, and leaves a gap in your registration history that customers and auditors will notice.",
      },
      {
        question: "What happens if I trade while my GST registration is cancelled?",
        answer:
          "You cannot lawfully collect tax or issue a tax invoice, and doing so creates a separate contravention more serious than the original default. Customers also lose the ability to claim input credit, which is usually what forces the issue commercially.",
      },
    ],
    relatedNotices: ["reg-17-cancellation-notice"],
    relatedFormats: ["gst-registration-cancellation-reply-format"],
    relatedSubServices: ["gst-registration-cancellation-revocation", "gst-appeal-filing-representation"],
  },

  // ────────────────────────────────────── Insolvency / NCLT
  {
    slug: "operational-creditor-insolvency-guide",
    title: "Insolvency as a Creditor — When It Works and When It Does Not",
    seoTitle: "Operational Creditor Insolvency",
    h1: "Insolvency as a Creditor: When It Works and When It Does Not",
    shortTitle: "Creditor's insolvency guide",
    metaDescription:
      "How an operational creditor brings an insolvency petition, the demand notice that must precede it, and why a disputed debt will defeat the application.",
    keywords: [
      "operational creditor insolvency petition",
      "section 9 IBC",
      "demand notice form 3 IBC",
      "pre-existing dispute IBC",
      "NCLT petition unpaid invoice",
    ],
    icon: "🏛️",
    practiceSlug: "insolvency-bankruptcy",
    standfirst:
      "A powerful lever that fails completely against a debtor who raised a dispute first.",
    intro: [
      "The Insolvency and Bankruptcy Code gives an unpaid supplier a route that is unusually effective: a petition that, if admitted, takes the debtor's management out of the hands of its promoters. The prospect of that outcome frequently produces payment before the petition is heard.",
      "It also fails completely in one common situation. If the debtor raised a genuine dispute about the debt before the statutory demand notice was served, the petition must be rejected — and the tribunal will not try the dispute. A creditor who has been exchanging correspondence about quality or shortfall for months may have no route here at all, however clearly the money is owed.",
      "This guide explains what the route requires, what defeats it, and how to judge whether it fits a particular debt before spending money on it.",
    ],
    whoThisIsFor: [
      "A supplier owed money by a corporate debtor",
      "A creditor deciding between insolvency and an ordinary recovery route",
      "A company that has received a demand notice under the Code",
    ],
    steps: [
      {
        title: "Confirm the debt is an operational debt and the debtor is a corporate person",
        detail:
          "The route is available against companies and LLPs, not against individuals or partnerships in the same way. An operational debt is one arising from the provision of goods or services, including employment dues and statutory dues.",
      },
      {
        title: "Check the debt exceeds the statutory threshold",
        detail:
          "There is a minimum default amount below which a petition cannot be brought. The threshold has been revised and is significantly higher than it was when the Code came into force, which has taken many small claims outside the route entirely.",
      },
      {
        title: "Establish there is no pre-existing dispute",
        detail:
          "This is the decisive question. If the debtor raised a genuine dispute about the quality, quantity or existence of the debt before the demand notice was served, the petition fails. The tribunal does not adjudicate the dispute — it only asks whether one plausibly existed. Correspondence disputing an invoice, however self-serving, is usually enough.",
      },
      {
        title: "Serve the statutory demand notice",
        detail:
          "A demand notice in the prescribed form must be served on the corporate debtor, giving the statutory period to pay or to bring an existing dispute to the creditor's notice. This step is mandatory and the petition cannot be filed without it.",
      },
      {
        title: "Wait out the statutory period",
        detail:
          "If the debtor pays, the matter ends. If the debtor replies raising a dispute, assess it honestly — proceeding against a plausible dispute wastes the filing and may attract costs. If there is no reply, the position for filing is strong.",
      },
      {
        title: "File the petition before the National Company Law Tribunal",
        detail:
          "Filed before the bench having territorial jurisdiction over the debtor's registered office, supported by the invoices, the demand notice, proof of service and an affidavit that no dispute notice was received.",
      },
      {
        title: "Understand what admission actually means",
        detail:
          "On admission the resolution process begins, a moratorium takes effect and an interim resolution professional takes over management. The creditor becomes one of a class and recovers through the resolution plan rather than individually. Admission is leverage, not payment.",
      },
    ],
    mistakes: [
      "Filing where correspondence shows the debtor disputed the invoice earlier. This single fact defeats the petition.",
      "Using the Code as a debt-collection tool for a genuinely contested claim, which attracts judicial criticism and sometimes costs.",
      "Overlooking the statutory threshold, which now excludes many smaller claims.",
      "Serving the demand notice informally rather than in the prescribed form, so the mandatory step is not validly completed.",
      "Expecting admission to produce payment in full. The creditor joins a class and recovers through a plan.",
      "Ignoring faster alternatives — a summary suit or an MSME reference may recover more, sooner, with less exposure.",
    ],
    statutes: ["Insolvency and Bankruptcy Code, 2016", "Companies Act, 2013"],
    faqs: [
      {
        question: "Can an unpaid supplier file an insolvency petition in India?",
        answer:
          "Yes, as an operational creditor against a corporate debtor, provided the default exceeds the statutory threshold, a demand notice in the prescribed form has been served, and no genuine dispute about the debt was raised before that notice.",
      },
      {
        question: "What is a pre-existing dispute and why does it matter?",
        answer:
          "A dispute about the quality, quantity or existence of the debt that the debtor raised before the demand notice was served. It is decisive: the tribunal will not adjudicate the dispute, only ask whether one plausibly existed, and if it did the petition must be rejected.",
      },
      {
        question: "What is the minimum amount for an insolvency petition?",
        answer:
          "There is a statutory minimum default amount, which was raised substantially from the figure that applied when the Code first came into force. Many smaller claims that would once have qualified now fall outside the route.",
      },
      {
        question: "Does an insolvency petition mean I will be paid in full?",
        answer:
          "No. If the petition is admitted, a moratorium takes effect and the creditor becomes part of a class recovering through a resolution plan. Operational creditors frequently recover a fraction. The value of the route is usually the leverage before admission rather than the distribution after it.",
      },
      {
        question: "Is insolvency better than a recovery suit?",
        answer:
          "It depends on the debt. For an undisputed debt above the threshold against a solvent company that wants to avoid the process, it is often the fastest route to payment. For a disputed debt, or one below the threshold, a summary suit or an MSME reference will serve better.",
      },
    ],
    relatedSubServices: ["operational-creditor-petition", "cirp-process-representation", "nclt-filing-and-representation"],
  },

  // ───────────────────────────────────── Section 9 interim relief
  {
    slug: "section-9-interim-relief-guide",
    title: "Section 9 Interim Relief — Protecting Assets Before an Award",
    seoTitle: "Section 9 Interim Relief Guide",
    h1: "Section 9 Interim Relief: Protecting Assets Before an Award",
    shortTitle: "Section 9 interim relief",
    metaDescription:
      "How to obtain urgent interim relief under Section 9 of the Arbitration Act, what the court looks for, and how it differs from Section 17.",
    keywords: [
      "section 9 arbitration act",
      "interim relief arbitration India",
      "section 9 vs section 17",
      "urgent relief before arbitration",
      "attachment before award",
    ],
    icon: "🛡️",
    practiceSlug: "arbitration-alternative-dispute-resolution",
    standfirst:
      "An award against a debtor with nothing left is worth nothing. This is how that is prevented.",
    intro: [
      "The most common way to lose an arbitration you have won is to obtain the award after the other side has disposed of everything worth executing against. Section 9 of the Arbitration and Conciliation Act exists to prevent exactly that, and it is available before the arbitration has even begun.",
      "It is also frequently used too late, or asked for in terms so broad that the court declines it. Interim relief is discretionary and the applicant has to show more than anxiety about recovery.",
      "This guide covers what Section 9 allows, what a court looks for before granting it, how it differs from the tribunal's own power under Section 17, and the practical mistakes that cause applications to fail.",
    ],
    whoThisIsFor: [
      "A party about to commence arbitration whose counterparty may dissipate assets",
      "Anyone who needs urgent protection before a tribunal can be constituted",
      "A party resisting an interim application",
    ],
    steps: [
      {
        title: "Establish that the relief is genuinely needed now",
        detail:
          "Section 9 is available before the arbitration begins, during it, and after the award before enforcement. The question is not whether relief would be convenient but whether something will be lost if it is not granted — assets moved, property altered, goods sold, a guarantee encashed.",
      },
      {
        title: "Identify what you actually want protected",
        detail:
          "Common relief includes securing the amount in dispute, preserving or taking custody of property, appointing a receiver, restraining the encashment of a bank guarantee, and injuncting a transfer. An application that asks for everything is weaker than one that asks precisely.",
      },
      {
        title: "Apply to the court with jurisdiction over the seat",
        detail:
          "The supervisory court is determined by the seat of the arbitration, not the venue of hearings and not necessarily where either party is based. Applying to the wrong court costs time that an urgent application does not have.",
      },
      {
        title: "Show the three things the court weighs",
        detail:
          "Broadly the same considerations that govern an injunction: a prima facie case on the merits, a balance of convenience favouring the applicant, and irreparable harm that damages would not remedy. Evidence of actual steps being taken to dissipate assets is worth far more than an assertion that it may happen.",
      },
      {
        title: "Be ready to give an undertaking",
        detail:
          "Interim relief is commonly granted on terms, including an undertaking in damages should the relief turn out to have been wrongly obtained, and sometimes security. The applicant should decide in advance what it can offer.",
      },
      {
        title: "Commence the arbitration promptly",
        detail:
          "Where relief is obtained before the arbitration begins, the court expects the reference to be commenced within the period the statute contemplates. Relief obtained and then not followed by an arbitration is liable to be vacated.",
      },
      {
        title: "Move to Section 17 once the tribunal is constituted",
        detail:
          "After the tribunal is in place the court will ordinarily not entertain a Section 9 application, because the tribunal has comparable powers under Section 17 and its orders are enforceable in the same way as a court's. Later applications belong before the tribunal.",
      },
    ],
    mistakes: [
      "Applying after the assets have already moved. Section 9 protects what still exists.",
      "Asking for sweeping relief rather than the specific protection the facts justify.",
      "Applying to the court where the party is based rather than the court supervising the seat.",
      "Asserting a risk of dissipation without evidence of it. Courts distinguish between anxiety and evidence.",
      "Obtaining relief and then not commencing the arbitration, so the order is vacated.",
      "Continuing to apply to the court after the tribunal is constituted, when Section 17 is the correct route.",
    ],
    statutes: ["Arbitration and Conciliation Act, 1996", "Code of Civil Procedure, 1908"],
    faqs: [
      {
        question: "What is Section 9 of the Arbitration and Conciliation Act?",
        answer:
          "It allows a party to apply to the court for interim measures of protection before the arbitration begins, during it, or after the award but before enforcement. Typical relief includes securing the amount in dispute, preserving property, appointing a receiver and restraining a transfer or an encashment.",
      },
      {
        question: "What is the difference between Section 9 and Section 17?",
        answer:
          "Section 9 is relief from the court; Section 17 is comparable relief from the arbitral tribunal once it is constituted. After the tribunal is in place the court will ordinarily decline to entertain a Section 9 application, because an order under Section 17 is enforceable in the same way as an order of the court.",
      },
      {
        question: "Can I get interim relief before starting arbitration?",
        answer:
          "Yes. Section 9 is expressly available before the arbitral proceedings commence. Where relief is granted at that stage the court expects the arbitration to be commenced within the period the statute contemplates, failing which the order may be vacated.",
      },
      {
        question: "What does a court look for before granting interim relief?",
        answer:
          "Broadly the considerations that govern an injunction — a prima facie case, the balance of convenience, and irreparable harm that an award of damages would not cure. Evidence that assets are actually being moved carries far more weight than an assertion that they might be.",
      },
      {
        question: "Which court do I apply to under Section 9?",
        answer:
          "The court exercising supervisory jurisdiction over the seat of the arbitration. The seat is fixed by the arbitration agreement and is distinct from the venue where hearings happen, so the correct court is not always the most obvious one.",
      },
    ],
    relatedSubServices: [],
  },

  // ------------------------------------------------ W7-09: Month 4, 6 guides
  //
  // Each is tied to a commercial page built this week rather than written
  // free-standing, so the guide layer reinforces the pages that can convert
  // instead of floating beside them. relatedSubServices, relatedFormats and
  // relatedNotices are populated on every one for the same reason.
  {
    slug: "rera-complaint-filing-guide",
    title: "Filing a RERA Complaint for Delayed Possession",
    seoTitle: "RERA Complaint Filing Guide",
    h1: "Filing a RERA Complaint for Delayed Possession",
    shortTitle: "RERA complaint",
    metaDescription:
      "The Section 18 election between refund with interest and continuing with delay interest, how a complaint is filed, and what the Authority awards.",
    keywords: [
      "RERA complaint filing",
      "delayed possession refund RERA",
      "Section 18 RERA interest",
      "builder delay complaint India",
      "RERA complaint procedure",
    ],
    icon: "🏗️",
    practiceSlug: "real-estate-urban-development",
    standfirst:
      "The choice between taking your money back and taking the flat is made once, and it decides everything that follows.",
    intro: [
      "Section 18 of the Real Estate (Regulation and Development) Act gives an allottee whose possession is late a choice, and it is a genuine either-or. Withdraw from the project and recover the entire amount paid with interest, or stay in it and claim interest for every month of delay until possession actually arrives.",
      "Most complaints that go wrong go wrong here. A complaint that asks for both, or that asks for refund and then accepts possession, hands the promoter an argument about election that can take a year to unpick.",
      "This guide sets out how the election works, what the Authority actually awards, how a complaint is filed and what it costs, and the points on which promoters most often succeed.",
    ],
    whoThisIsFor: [
      "Allottees whose agreed possession date has passed",
      "Buyers offered possession without an occupation certificate",
      "Allottees deciding between refund and interest for delay",
      "Promoters facing a complaint and assessing exposure",
    ],
    steps: [
      {
        title: "Fix the agreed date from the agreement, not the brochure",
        detail:
          "The date that matters is the one in the registered agreement for sale, together with any grace period it provides. Marketing material and verbal assurances are not the obligation, and a complaint built on them is weaker than it feels.",
      },
      {
        title: "Decide the relief, and commit to it",
        detail:
          "Refund with interest under Section 18(1), or interest for delay under the proviso. Take advice before electing: refund ends the allotment and returns the money, while interest preserves an asset that may have appreciated well beyond the interest foregone.",
      },
      {
        title: "Send the notice first",
        detail:
          "A notice under Sections 18 and 19 is not mandatory but it records the election, fixes the date from which the promoter was on notice, and settles a material proportion of matters before any filing.",
      },
      {
        title: "File before the Authority, not the Tribunal",
        detail:
          "A complaint for refund, interest and compensation is filed before the Real Estate Regulatory Authority of the state in which the project is registered, under Section 31. The Appellate Tribunal hears appeals, not complaints.",
      },
      {
        title: "Prove payment, precisely",
        detail:
          "Every instalment, with date, mode and bank reference, reconciled against the agreement's payment plan. Interest runs from the respective dates of payment, so an imprecise schedule reduces the award even where liability is admitted.",
      },
      {
        title: "Deal with the occupation certificate point",
        detail:
          "An offer of possession without an occupation certificate is not a valid offer, and the delay continues to run. Promoters routinely rely on such an offer to stop the interest clock; the complaint should meet it directly.",
      },
    ],
    mistakes: [
      "Claiming refund and possession in the alternative without electing, which invites a preliminary objection",
      "Relying on the brochure date rather than the registered agreement",
      "Accepting possession and continuing to claim refund",
      "Filing before the Appellate Tribunal instead of the Authority",
      "Omitting the payment schedule, which is what interest is computed on",
      "Treating a possession offer without an occupation certificate as ending the delay",
    ],
    statutes: [
      "Real Estate (Regulation and Development) Act, 2016 — Sections 18, 19, 31, 71",
      "The state Real Estate (Regulation and Development) Rules, for the rate of interest",
      "Consumer Protection Act, 2019 — where the allottee elects that forum instead",
    ],
    faqs: [
      {
        question: "Can I claim both refund and possession?",
        answer:
          "No. Section 18(1) presents them as alternatives, and the election is yours but it is a single election. You either withdraw from the project and take the money back with interest, or you stay in it and take interest for the delay until possession. A complaint pleading both is met with an objection on election that delays the matter considerably, so the choice should be made before filing rather than left to the Authority.",
      },
      {
        question: "What rate of interest does RERA award?",
        answer:
          "The rate is prescribed by the rules of the state concerned, and most states fix it by reference to the State Bank of India's highest marginal cost of lending rate plus a margin — commonly two per cent. The same rate applies both ways, so a defaulting allottee pays the promoter at that rate too. The current state rule should be checked rather than assumed, because the benchmark has been revised.",
      },
      {
        question: "Is RERA better than the consumer forum for a delayed flat?",
        answer:
          "Usually, for delay. RERA is the specialist forum, the Section 18 entitlement to interest is statutory rather than discretionary, and the Authority is obliged to decide within sixty days. The consumer commissions remain open and are sometimes preferable where the claim is substantially for compensation rather than interest, or where the project is unregistered. You cannot pursue both for the same relief.",
      },
    ],
    relatedSubServices: [],
    relatedFormats: ["legal-notice-builder-delayed-possession-format"],
    relatedNotices: [],
  },
  {
    slug: "defamation-and-online-takedown-guide",
    title: "Defamation and Online Takedown in India",
    seoTitle: "Defamation and Takedown Guide",
    h1: "Defamation and Online Takedown in India",
    shortTitle: "Defamation",
    metaDescription:
      "Truth is a complete defence, which shapes every step. Preserving evidence, notice, intermediary takedown and when a suit is worth bringing.",
    keywords: [
      "online defamation India",
      "content takedown notice",
      "defamation suit India",
      "intermediary takedown IT Rules",
      "fake review removal India",
    ],
    icon: "🗣️",
    serviceSlug: "legal-notice-drafting-reply",
    standfirst:
      "The first question is not how damaging the statement is. It is whether it is true.",
    intro: [
      "A defamation claim is read by the other side looking for one thing, and that thing is proof. Truth published for the public good is a complete defence under the exceptions to Section 356 of the Bharatiya Nyaya Sanhita, so a notice sent over a statement that is substantially accurate tends to make matters worse by putting the proof on the record.",
      "The second question is whether the statement is fact or opinion. An allegation of fact can be defamatory; an expression of opinion, however hostile, generally cannot. A great many complaints about reviews and social posts founder on this distinction alone.",
      "This guide covers preserving the evidence before anything is sent, the notice, the intermediary route where the publisher is anonymous, and the circumstances in which a suit is actually worth bringing.",
    ],
    whoThisIsFor: [
      "Businesses facing false factual claims in reviews or competitor messaging",
      "Professionals whose reputation is the practice",
      "Individuals targeted in circulated messages or posts",
      "Publishers and platforms that have received a notice",
    ],
    steps: [
      {
        title: "Capture the evidence before you act",
        detail:
          "Screenshots showing the URL and timestamp, archive captures, and the account details. Material disappears the day after a notice arrives, and a claim about a deleted post is markedly harder to prove than one about a live one.",
      },
      {
        title: "Test it against the defences",
        detail:
          "Truth for the public good, fair comment on a matter of public interest, and qualified privilege. If the statement survives all three, there is a claim. If it does not, the honest advice is to address the underlying facts instead.",
      },
      {
        title: "Separate fact from opinion",
        detail:
          "\"They are thieves\" asserts a fact. \"Terrible service, would not recommend\" is an opinion and is not actionable however unfair it feels commercially.",
      },
      {
        title: "Send a notice that asks for what is useful",
        detail:
          "Takedown and a retraction of equal prominence, within a stated period. A large damages figure in a pre-litigation notice is easily characterised as an attempt to silence criticism and frequently makes a publisher dig in.",
      },
      {
        title: "Use the intermediary route where the author is anonymous",
        detail:
          "Where there is nobody to serve, a grievance to the platform under the Intermediary Guidelines is faster and often more effective than litigation. The Rules impose timelines on acknowledgement and disposal.",
      },
      {
        title: "Consider the injunction, and its limits",
        detail:
          "Courts grant interim injunctions restraining continued publication, but are cautious about prior restraint. An order is more readily obtained where publication is ongoing and the falsity is demonstrable on documents.",
      },
    ],
    mistakes: [
      "Sending a notice over a statement that is substantially true",
      "Complaining about an opinion rather than an assertion of fact",
      "Failing to preserve the post before the notice goes out",
      "Claiming a headline damages figure that becomes the story",
      "Serving the platform instead of the author, or the author instead of the platform, without considering which is effective",
      "Bringing criminal proceedings where a takedown was the actual objective",
    ],
    statutes: [
      "Bharatiya Nyaya Sanhita, 2023 — Section 356 and the exceptions",
      "Information Technology Act, 2000 — Section 79 and the Intermediary Guidelines",
      "Code of Civil Procedure, 1908 — Order XXXIX Rules 1 and 2",
    ],
    faqs: [
      {
        question: "Can I get a Google review removed?",
        answer:
          "Only if it asserts something false as a fact. Platforms remove content that breaches their policies or that a court has ordered removed, and a review expressing dissatisfaction breaches neither. Where the review alleges a specific untrue fact — theft, a health violation, a qualification the business does not hold — a report to the platform, followed if necessary by a notice or court order, is the route. A notice to an anonymous reviewer achieves nothing because there is nobody to serve.",
      },
      {
        question: "Is criminal defamation worth pursuing?",
        answer:
          "Rarely, if the objective is removal. A criminal complaint is slow, the standard of proof is high, and the exceptions are wide. It also tends to attract more attention to the statement than the statement itself attracted. Where the objective is to stop publication and correct the record, a civil injunction and a platform takedown achieve it faster. Criminal proceedings make sense mainly where the conduct is persistent and targeted.",
      },
      {
        question: "How quickly must a platform act on a takedown request?",
        answer:
          "The Intermediary Guidelines require a grievance officer to acknowledge a complaint within a short fixed period and dispose of it within a further period, and impose a shorter timeline for certain categories of content. Platforms comply variably. Where the content is clearly unlawful the mechanism works; where the question is contested, the platform will generally await a court order rather than adjudicate between the parties.",
      },
    ],
    relatedSubServices: ["legal-notice-defamation"],
    relatedFormats: [],
    relatedNotices: [],
  },
  {
    slug: "partnership-dissolution-and-accounts-guide",
    title: "Dissolving a Partnership and Taking Accounts",
    seoTitle: "Partnership Dissolution Guide",
    h1: "Dissolving a Partnership and Taking Accounts",
    shortTitle: "Partnership dissolution",
    metaDescription:
      "Section 69 bars an unregistered firm from suing on the contract but preserves dissolution and accounts. How that shapes what you claim.",
    keywords: [
      "partnership dissolution India",
      "suit for accounts partnership",
      "Section 69 unregistered firm",
      "partner excluded from business",
      "dissolution notice partnership at will",
    ],
    icon: "🤝",
    serviceSlug: "legal-notice-drafting-reply",
    standfirst:
      "Whether the firm is registered decides what you are allowed to ask for. Check that before anything else.",
    intro: [
      "Partnership disputes turn on one procedural point more often than on any question of fact. Section 69 of the Indian Partnership Act bars an unregistered firm, and a partner suing on its behalf, from enforcing a right arising from the partnership contract — which disposes of a great many claims before the merits are reached.",
      "What Section 69(3) expressly preserves is the suit for dissolution of the firm, and for accounts of a dissolved firm. That exception is the reason a well-framed claim by a partner in an unregistered firm asks for dissolution and accounts rather than for damages for breach of the deed.",
      "This guide covers the registration question, how a partnership at will is dissolved, what taking accounts actually involves, and how to protect the firm's assets while it happens.",
    ],
    whoThisIsFor: [
      "Partners excluded from the business, the premises or the books",
      "Partners wishing to exit a partnership at will",
      "Retiring partners whose capital has not been settled",
      "LLP partners in dispute over contribution or management",
    ],
    steps: [
      {
        title: "Establish the registration position",
        detail:
          "Registration with the Registrar of Firms, and whether your name appears in the register as a partner. Both matter: Section 69(1) bars a suit by a person suing as a partner unless they are shown as such in the register.",
      },
      {
        title: "Read the deed for the exit mechanism",
        detail:
          "Whether the partnership is at will or for a fixed term, what the deed says about retirement and notice, and how the retiring partner's share is to be valued. A deed that converts a partnership at will into one for a term removes the unilateral right to dissolve.",
      },
      {
        title: "Secure the books and the bank first",
        detail:
          "A partner pushed out of the business is pushed out of the records at the same time. An injunction restraining unilateral operation of the firm's accounts and disposal of its property is usually more urgent than the dissolution itself.",
      },
      {
        title: "Serve notice of dissolution where the firm is at will",
        detail:
          "Written notice to all other partners under Section 43 dissolves the firm from the date stated, or from the date of communication. No ground need be shown and no order is required.",
      },
      {
        title: "Frame the claim as dissolution and accounts",
        detail:
          "Particularly where registration is doubtful. A claim so framed falls within the Section 69(3) exception, where a claim framed as breach of the deed may be barred outright.",
      },
      {
        title: "Take accounts on the statutory order",
        detail:
          "Section 48 fixes the order in which assets are applied — losses first from profits, then capital, then by the partners; assets first to outside debts, then to partners' advances, then capital, then the residue. Accounts taken in a different order are reopened.",
      },
    ],
    mistakes: [
      "Suing for breach of the partnership deed when the firm is unregistered",
      "Dissolving a fixed-term partnership by notice, which does not work",
      "Leaving the bank account in the other partner's sole operation while the suit proceeds",
      "Failing to check whether your own name appears in the register of firms",
      "Treating the LLP the same as a partnership — the governing Act and the forum both differ",
      "Taking accounts without regard to the Section 48 order of application",
    ],
    statutes: [
      "Indian Partnership Act, 1932 — Sections 43, 48, 69",
      "Limited Liability Partnership Act, 2008 — Sections 23, 43, 63",
      "Specific Relief Act, 1963 — Sections 37, 38",
    ],
    faqs: [
      {
        question: "Our partnership is not registered. What can I actually claim?",
        answer:
          "Dissolution of the firm, accounts of the dissolved firm, and realisation of the property of a dissolved firm. Section 69(3) preserves those expressly. What you cannot do is sue to enforce a right arising from the partnership contract — so a claim framed as breach of the deed, or for a sum due under it, is barred. In practice the same money is recovered, but through the accounts rather than as damages.",
      },
      {
        question: "How do I dissolve a partnership at will?",
        answer:
          "By written notice to all the other partners stating the intention to dissolve, under Section 43. The firm dissolves from the date mentioned in the notice, or from the date the notice is communicated if no date is stated. No reason is required and no court is involved. The right is absolute, which is exactly why so many deeds are drafted to make the partnership one for a fixed term instead.",
      },
      {
        question: "My partner is running the business and paying himself. What do I do first?",
        answer:
          "Apply for an injunction, before the dissolution notice if necessary. A notice demanding accounts is the right step but it is slow, and the firm's bank balance can be gone inside a week. An application restraining unilateral operation of the account and disposal of firm property, supported by the bank mandate and the deed, is what preserves something to take accounts of later.",
      },
    ],
    relatedSubServices: ["legal-notice-partnership-dispute"],
    relatedFormats: [],
    relatedNotices: [],
  },
  {
    slug: "retrenchment-and-layoff-compliance-guide",
    title: "Retrenchment and Layoff: Getting the Process Right",
    seoTitle: "Retrenchment Compliance Guide",
    h1: "Retrenchment and Layoff: Getting the Process Right",
    shortTitle: "Retrenchment",
    metaDescription:
      "Notice, compensation and government notice must all precede the retrenchment. Done afterwards they do not cure it — the termination is void.",
    keywords: [
      "retrenchment process India",
      "Section 25F compliance",
      "layoff compensation India",
      "last in first out rule",
      "Chapter VB permission retrenchment",
    ],
    icon: "📉",
    serviceSlug: "labour-court-employment-disputes",
    standfirst:
      "Three things must happen before the retrenchment takes effect. Doing them afterwards does not fix it.",
    intro: [
      "Retrenchment of a workman is lawful only if one month's notice or wages in lieu, compensation of fifteen days' average pay for each completed year, and notice to the appropriate government all precede it. Section 25F is a condition precedent, not a payment obligation, and a retrenchment carried out without satisfying it is void rather than irregular.",
      "The usual consequence on an industrial dispute is reinstatement with continuity of service and back wages — an outcome several times more expensive than the compensation that would have been payable.",
      "This guide covers who counts as a workman, how continuous service is computed, the last-in-first-out rule and when it can be departed from, and the threshold above which prior government permission is required.",
    ],
    whoThisIsFor: [
      "Employers reducing headcount, closing a unit or restructuring",
      "HR teams at establishments approaching the Chapter VB threshold",
      "Workmen retrenched without notice or compensation",
      "Employers facing a dispute over a completed retrenchment",
    ],
    steps: [
      {
        title: "Identify who is a workman",
        detail:
          "Section 2(s) turns on the nature of the duties, not the designation. A person called a manager who supervises nobody and exercises no independent discretion is frequently a workman, and the protections then apply in full.",
      },
      {
        title: "Compute continuous service under Section 25B",
        detail:
          "An employee who has worked 240 days in the preceding twelve months has one year of continuous service. Breaks, leave and layoff periods are treated in specific ways, and the computation decides both eligibility and quantum.",
      },
      {
        title: "Apply last in, first out",
        detail:
          "Section 25G requires the most recently employed workman in the category to go first, and requires reasons to be recorded for any departure. Selecting on performance without recording reasons is the single most common ground on which a retrenchment is set aside.",
      },
      {
        title: "Check whether permission is required",
        detail:
          "Establishments above the statutory threshold need prior permission from the appropriate government under Chapter VB for retrenchment, layoff or closure. Proceeding without it is unlawful irrespective of what is paid.",
      },
      {
        title: "Pay and notify before, not after",
        detail:
          "Notice or wages in lieu, compensation, and notice to the appropriate government must all be complete before the retrenchment takes effect. Tendering compensation after the event does not cure the defect.",
      },
      {
        title: "Observe the re-employment preference",
        detail:
          "Section 25H gives retrenched workmen a preference if the employer later recruits for the same category. Ignoring it generates a fresh dispute some months after the first one has settled.",
      },
    ],
    mistakes: [
      "Treating designation as determinative of workman status",
      "Paying compensation after the termination rather than before",
      "Departing from last-in-first-out without recording reasons",
      "Missing the Chapter VB permission requirement entirely",
      "Procuring resignations under pressure and treating them as voluntary",
      "Recruiting for the same category without offering the retrenched workmen first refusal",
    ],
    statutes: [
      "Industrial Disputes Act, 1947 — Sections 2(s), 25B, 25F, 25G, 25H, 25N, 25O",
      "Industrial Employment (Standing Orders) Act, 1946",
      "Payment of Gratuity Act, 1972 — Section 4",
    ],
    faqs: [
      {
        question: "How much is retrenchment compensation?",
        answer:
          "Fifteen days' average pay for every completed year of continuous service, and for any part of a year in excess of six months, under Section 25F(b). This is in addition to one month's notice or wages in lieu, and separate from gratuity, which is computed independently under the Payment of Gratuity Act. Continuous service is computed under Section 25B, where 240 days of work in the preceding twelve months constitutes a year.",
      },
      {
        question: "Can we select who goes on performance rather than seniority?",
        answer:
          "Yes, but only if the reasons are recorded. Section 25G sets last-in-first-out as the default for workmen in a particular category and permits departure for reasons to be recorded in writing. Employers routinely select on performance and record nothing, and the retrenchment is then set aside on that ground without the labour court examining whether the performance assessment was fair. The record is what makes the decision defensible.",
      },
      {
        question: "Is a negotiated exit safer than a retrenchment?",
        answer:
          "Often, but only if it is genuinely negotiated. A resignation or a mutual separation agreed on proper consideration, with the employee advised and unpressured, is considerably safer than a defective retrenchment. A resignation procured by pressure is treated by labour courts as termination by the employer, and the retrenchment provisions then apply to it — with the added difficulty that the employer has already characterised it as voluntary.",
      },
    ],
    relatedSubServices: ["retrenchment-layoff-compliance"],
    relatedFormats: ["legal-notice-employer-unpaid-dues-format"],
    relatedNotices: ["termination-show-cause-reply"],
  },
  {
    slug: "trademark-registration-and-opposition-guide",
    title: "Trademark Registration, Objection and Opposition",
    seoTitle: "Trademark Opposition Guide",
    h1: "Trademark Registration, Objection and Opposition",
    shortTitle: "Trademarks",
    metaDescription:
      "From filing to registration, the objections that arise under Sections 9 and 11, and the four-month opposition window that cannot be extended.",
    keywords: [
      "trademark registration India",
      "trademark objection reply",
      "trademark opposition procedure",
      "Section 11 trademark refusal",
      "TM application process",
    ],
    icon: "®️",
    practiceSlug: "intellectual-property-rights",
    standfirst:
      "Two deadlines decide most trademark disputes, and neither can be extended.",
    intro: [
      "Trademark practice in India is forgiving about many things and unforgiving about two. An opposition must be filed within four months of the mark's advertisement in the Journal, and an applicant served with an opposition must file a counter-statement within two months or the application is deemed abandoned. Neither period admits of extension.",
      "Everything else — examination objections under Sections 9 and 11, evidence, hearings — is negotiable on timelines to some degree. Those two are not, and a very large number of marks are lost to them rather than to any question of similarity.",
      "This guide takes the application from filing through examination, publication, opposition and registration, and sets out what evidence of use actually needs to look like.",
    ],
    whoThisIsFor: [
      "Businesses filing a first trademark application",
      "Applicants who have received an examination report",
      "Proprietors who have found a conflicting mark advertised",
      "Applicants served with a notice of opposition",
    ],
    steps: [
      {
        title: "Search before you file",
        detail:
          "The public search on the Registry covers identical and similar marks by class. Filing into a conflict costs the fee, the examination cycle and usually a year before the objection arrives.",
      },
      {
        title: "Answer the examination report on the right ground",
        detail:
          "An objection under Section 9 says the mark is descriptive or non-distinctive and is met with evidence of acquired distinctiveness. One under Section 11 says it conflicts with an earlier mark and is met on dissimilarity, consent or honest concurrent use. The two require different material.",
      },
      {
        title: "Watch the Journal",
        detail:
          "Once the mark is advertised the four-month clock runs whether or not you know about it. A watch service on your class is the practical answer, because businesses typically notice a competing mark only once it is in the market.",
      },
      {
        title: "Oppose within four months",
        detail:
          "Notice of opposition in Form TM-O, setting out the grounds. Late oppositions are not taken on file, and the remedy then becomes rectification, which is slower and requires displacing a registered proprietor.",
      },
      {
        title: "File the counter-statement within two months",
        detail:
          "If you are the applicant, this is the deadline that matters more than any argument. Failure means deemed abandonment under Section 21(2), with no consideration of the merits.",
      },
      {
        title: "Prove use with documents, not declarations",
        detail:
          "Dated invoices, packaging, advertising with spend figures, and continuity across the period claimed. A declaration of use unsupported by documents carries very little weight at the hearing.",
      },
    ],
    mistakes: [
      "Filing without a search and discovering the conflict at examination",
      "Meeting a Section 11 objection with evidence addressed to Section 9",
      "Missing the four-month opposition window because nobody monitors the Journal",
      "Letting the two-month counter-statement deadline pass",
      "Claiming use from a date the invoices do not support",
      "Allowing a registration to lapse into five years of non-use, which exposes it to removal",
    ],
    statutes: [
      "Trade Marks Act, 1999 — Sections 9, 11, 21, 47, 57",
      "Trade Marks Rules, 2017",
      "Commercial Courts Act, 2015 — for infringement and passing-off suits",
    ],
    faqs: [
      {
        question: "How long does trademark registration take in India?",
        answer:
          "Where nothing goes wrong, roughly twelve to eighteen months from filing to registration. An examination objection adds several months, and a contested opposition commonly adds two to four years. The application number and the right to use the TM symbol arise on filing, so the mark can be used and enforced on a passing-off basis while the application is pending.",
      },
      {
        question: "I received an examination report. Is my application refused?",
        answer:
          "No. An examination report raises objections and invites a reply, ordinarily within a month, and most objections are answerable. Whether the answer succeeds depends on matching it to the ground: a Section 9 objection on descriptiveness is met with evidence that the mark has acquired distinctiveness through use, while a Section 11 objection on an earlier similar mark is met on dissimilarity, on consent from the earlier proprietor, or on honest concurrent use.",
      },
      {
        question: "Someone has registered a mark similar to ours. Is it too late?",
        answer:
          "Not necessarily, but the route has changed. Opposition is gone once registration is granted; what remains is rectification under Sections 47 or 57 — removal for non-use over five years and three months, or because the entry was wrongly made. If you have prior use, an action for passing off is also available regardless of the other party's registration, and is frequently the stronger claim where your use predates theirs.",
      },
    ],
    relatedSubServices: [],
    relatedFormats: [],
    relatedNotices: [],
  },
  {
    slug: "restoring-a-struck-off-company-guide",
    title: "Restoring a Struck Off Company",
    seoTitle: "Restore Struck Off Company Guide",
    h1: "Restoring a Struck Off Company",
    shortTitle: "Restoration",
    metaDescription:
      "Three years to appeal to the NCLT, the evidence of operation the Tribunal looks for, and why director disqualification needs separate relief.",
    keywords: [
      "restore struck off company",
      "Section 252 NCLT appeal",
      "company name restoration India",
      "director disqualification removal",
      "STK-7 revival",
    ],
    icon: "🏛️",
    serviceSlug: "company-registration-roc-compliance",
    standfirst:
      "Restoring the company and clearing the directors are two different problems. The second is usually the expensive one.",
    intro: [
      "A company struck off under Section 248 is dissolved. Its bank accounts become inoperable, assets held in its name cannot be dealt with, and the directors of a company struck off for non-filing are disqualified under Section 164(2) for five years — across every other board they sit on.",
      "The name can be restored by the National Company Law Tribunal under Section 252 within three years, and the application succeeds where the company shows it was in fact carrying on business, or that restoration is otherwise just. What restoration does not do by itself is lift the directors' disqualification.",
      "This guide covers the evidence the Tribunal looks for, the filings that will be ordered as a condition, the separate problem of disqualification, and the far cheaper alternative of answering the STK-1 notice before any of this becomes necessary.",
    ],
    whoThisIsFor: [
      "Companies struck off for non-filing that were in fact trading",
      "Directors disqualified as a consequence of a strike off",
      "Creditors and members needing the company restored to pursue a claim",
      "Companies holding an asset that cannot be dealt with while dissolved",
    ],
    steps: [
      {
        title: "Find the order and the Gazette date",
        detail:
          "The three years run from publication of the strike off, not from when the company found out. The STK-7 order and the Gazette notification fix the period and must be filed with the appeal.",
      },
      {
        title: "Assemble proof that the company operated",
        detail:
          "Bank statements showing transactions, GST and income tax returns filed, invoices, employee records and audited accounts for the relevant years. This is the heart of the petition and no amount of submissions substitutes for it.",
      },
      {
        title: "Where it genuinely was not trading, change the argument",
        detail:
          "The case then rests on restoration being otherwise just — typically because the company holds an asset that cannot be realised, or because proceedings are pending by or against it. That case must be made on the specific purpose, not on a general wish to revive the name.",
      },
      {
        title: "Budget for the filings, not just the petition",
        detail:
          "Restoration is almost always conditional on bringing every outstanding AOC-4 and MGT-7 up to date with late fees, and frequently on costs to the Registrar. On several years of defaults the filing cost can exceed the legal cost.",
      },
      {
        title: "Deal with disqualification separately",
        detail:
          "Section 164(2) disqualification follows the director to every other company and is not lifted by the company's restoration. It ordinarily needs its own relief, and for a director sitting on several boards it is the more pressing issue.",
      },
      {
        title: "Better: answer the STK-1",
        detail:
          "Thirty days from the notice, a representation with the evidence of operation, and the pending returns filed. That is a fraction of the cost and time of restoration, and it is the step most companies miss because the notice goes to a registered office nobody checks.",
      },
    ],
    mistakes: [
      "Missing the three years because the Gazette date was never checked",
      "Filing the petition without documentary proof of operation",
      "Assuming restoration clears the directors' disqualification",
      "Under-budgeting the outstanding filings and late fees",
      "Treating strike off as a way to close a company with liabilities, which Section 250 prevents",
      "Ignoring the STK-1 notice, which is the cheap moment to fix all of it",
    ],
    statutes: [
      "Companies Act, 2013 — Sections 164(2), 248, 250, 252, 455",
      "Companies (Removal of Names of Companies from the Register of Companies) Rules, 2016",
      "National Company Law Tribunal Rules, 2016",
    ],
    faqs: [
      {
        question: "How long do I have to restore a struck off company?",
        answer:
          "Three years from the date of the strike off order, where the appeal is brought by the company, a member, a creditor or a workman under Section 252(1). The Registrar itself can apply for up to twenty years. The period runs from publication, so the date in the Official Gazette governs rather than the date the company became aware — which is frequently much later, because STK-1 and STK-7 both go to the registered office.",
      },
      {
        question: "Does striking off wipe out the company's debts?",
        answer:
          "No, and this is a widely held misunderstanding. Section 250 expressly preserves the liability of every director, officer and member, and it continues as if the company had not been dissolved. Creditors can still proceed against those persons. Strike off is therefore not a way to close a company with liabilities in it, and attempting to use it that way leaves the directors personally exposed with no company left to defend the claim.",
      },
      {
        question: "Can we avoid all this if the notice has just arrived?",
        answer:
          "Yes, and far more cheaply. An STK-1 notice gives thirty days to send a representation with supporting documents. Filing the pending AOC-4 and MGT-7 and putting the evidence of operation on record at that stage ordinarily ends the matter, at a small fraction of the cost of a restoration petition and without any disqualification arising. The thirty days run from the date on the notice, not from when you read it.",
      },
    ],
    relatedSubServices: [],
    relatedFormats: [],
    relatedNotices: ["stk-1-strike-off-notice"],
  },
];

// ───────────────────────────────────────────────────────── helpers

export const getGuides = (): Guide[] => guides;

export const getGuideBySlug = (slug: string): Guide | undefined =>
  guides.find((g) => g.slug === slug);

export const getAllGuideSlugs = (): string[] => guides.map((g) => g.slug);

export const getGuidesForService = (serviceSlug: string): Guide[] =>
  guides.filter((g) => g.serviceSlug === serviceSlug);

export const getGuidesForPractice = (practiceSlug: string): Guide[] =>
  guides.filter((g) => g.practiceSlug === practiceSlug);

/**
 * Related guides, rotated rather than sliced from the head.
 *
 * The same bug fixed across four datasets in W2-10: a fixed `.slice(0, n)` on
 * an ordered array always surfaces the same first entries, leaving the tail
 * with no inbound links at all. Written correctly here from the start.
 */
export const getRelatedGuides = (slug: string, limit = 3): Guide[] => {
  const idx = guides.findIndex((g) => g.slug === slug);
  if (idx === -1) return [];
  const current = guides[idx];
  const sameService = guides.filter(
    (g) => g.slug !== slug && (g.serviceSlug ?? g.practiceSlug) === (current.serviceSlug ?? current.practiceSlug)
  );
  const others = guides.filter(
    (g) => g.slug !== slug && (g.serviceSlug ?? g.practiceSlug) !== (current.serviceSlug ?? current.practiceSlug)
  );
  const rotate = <T,>(pool: T[], n: number): T[] => {
    if (pool.length === 0) return [];
    const start = ((idx % pool.length) + pool.length) % pool.length;
    return [...pool.slice(start), ...pool.slice(0, start)].slice(0, n);
  };
  return [...rotate(sameService, limit), ...rotate(others, limit)].slice(0, limit);
};
