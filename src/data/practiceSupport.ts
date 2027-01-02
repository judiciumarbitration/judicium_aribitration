/**
 * Practice-area supporting pages — Appendix A, "new depth beneath the
 * highest-demand practice areas" (6 in Month 2).
 *
 * CANNIBALISATION CONTROL. The firm already publishes on several of these
 * subjects, and a third page on the same ground would split link equity rather
 * than add reach. Each page here is therefore strictly TRANSACTIONAL, and the
 * separation is deliberate:
 *
 *   /glossary/section-9-arbitration-act     definitional  "what is Section 9"
 *   /insights/section-9-vs-section-17...    analytical    "which route, and why"
 *   this page                               transactional "we file these, here is
 *                                                          what it takes"
 *
 * These pages therefore carry scope of work, what we need from the client,
 * timeline and cost drivers — and almost no legal exposition. They link out to
 * the glossary term and the article for the law, which also funnels those
 * informational pages toward an instruction.
 */

export interface SupportStep {
  title: string;
  detail: string;
}

export interface SupportFAQ {
  question: string;
  answer: string;
}

export interface PracticeSupport {
  slug: string;
  /** Practice-area slug this sits beneath. */
  parentSlug: string;
  title: string;
  seoTitle: string;
  h1: string;
  shortTitle: string;
  metaDescription: string;
  keywords: string[];
  /** Statutory hook shown as a badge. */
  provision: string;
  /** Short, transactional opener — what the work is, not what the law says. */
  intro: string;
  /** When a client should be instructing us. */
  whenToAct: string;
  whatWeDo: string[];
  /** What the client has to provide for us to start. */
  weNeedFromYou: string[];
  process: SupportStep[];
  /** Where it is heard. */
  forum: string[];
  timeline: string;
  /** What actually drives the cost — stated honestly. */
  costDrivers: string[];
  faqs: SupportFAQ[];
  /** Informational pages this links out to, so the three layers connect. */
  readAlso: { label: string; href: string }[];
  order: number;
}

export const practiceSupport: PracticeSupport[] = [
  // --------------------------------------------------- Arbitration (3)
  {
    slug: "section-9-interim-relief",
    parentSlug: "arbitration-alternative-dispute-resolution",
    title: "Section 9 Interim Relief Applications",
    seoTitle: "Section 9 Interim Relief Lawyers",
    h1: "Section 9 Interim Relief Applications",
    shortTitle: "Section 9 relief",
    metaDescription:
      "Urgent court relief before or during arbitration — asset freezing, injunctions, security for the claim. Delhi NCR. Call +91-9899686318.",
    keywords: [
      "Section 9 arbitration lawyer Delhi",
      "interim relief arbitration India",
      "Section 9 application filing",
      "asset freezing arbitration",
    ],
    provision: "Section 9, Arbitration and Conciliation Act, 1996",
    intro:
      "Section 9 applications are urgent work. They are brought when assets are about to move, a bank guarantee is about to be invoked, or property is about to be disposed of — and they are won or lost on how quickly and how completely the application is put together.",
    whenToAct:
      "The moment you have reason to believe the other side will dissipate assets, encash a guarantee or alter the status quo. Delay is the single most common reason these applications fail.",
    whatWeDo: [
      "Urgent applications before the Commercial Court or High Court",
      "Securing the amount in dispute, and attachment before judgment",
      "Injunctions restraining invocation or encashment of bank guarantees",
      "Appointment of a receiver and preservation of property",
      "Opposing Section 9 applications brought against clients",
    ],
    weNeedFromYou: [
      "The contract containing the arbitration clause",
      "Correspondence showing the dispute and the threatened action",
      "Evidence of the apprehended dissipation — asset transfers, notices, bank communications",
      "Details of the assets sought to be secured",
      "Your own financial position, since an undertaking as to damages is usually required",
    ],
    process: [
      {
        title: "Assess urgency and forum",
        detail:
          "Whether the matter is urgent enough for an ex parte order, and which court has jurisdiction, determined by the seat of arbitration.",
      },
      {
        title: "File and move",
        detail:
          "The application is filed with an affidavit and the documentary record, and moved for urgent hearing. Interim protection is often granted the same day where the case is made out.",
      },
      {
        title: "Commence arbitration",
        detail:
          "Where relief is granted before arbitration begins, Section 9(2) requires arbitration to be commenced within ninety days of the order or such further time as the court allows.",
      },
    ],
    forum: [
      "Commercial Court having jurisdiction over the seat",
      "High Court, where the pecuniary or subject-matter jurisdiction lies there",
    ],
    timeline:
      "Urgent applications are commonly listed within days. Ad interim protection can follow at the first hearing; final disposal takes weeks to months.",
    costDrivers: [
      "Whether ex parte relief is sought, which requires a fuller disclosure obligation",
      "The number of assets and jurisdictions involved",
      "Whether the other side contests and files a reply",
      "Whether the matter requires a court-appointed receiver or local commissioner",
    ],
    faqs: [
      {
        question: "Can I get Section 9 relief before arbitration has started?",
        answer:
          "Yes. Section 9 relief is available before arbitral proceedings commence, during them, and after the award but before enforcement. Where relief is granted before commencement, Section 9(2) requires the arbitration to be commenced within ninety days of the order, or such further time as the court allows.",
      },
      {
        question: "Should I go to court under Section 9 or to the tribunal under Section 17?",
        answer:
          "Once the tribunal is constituted, Section 9(3) bars the court from entertaining an application unless it finds that the Section 17 remedy would not be efficacious. Before constitution, Section 9 is the only route. Where relief is needed against a third party the court is generally the better forum, since a tribunal's authority runs only between the parties.",
      },
    ],
    readAlso: [
      {
        label: "Section 9 vs Section 17 — which route to take",
        href: "/insights/section-9-vs-section-17-arbitration-act",
      },
      { label: "What is Section 9?", href: "/glossary/section-9-arbitration-act" },
    ],
    order: 1,
  },
  {
    slug: "section-11-arbitrator-appointment",
    parentSlug: "arbitration-alternative-dispute-resolution",
    title: "Section 11 Arbitrator Appointment",
    seoTitle: "Section 11 Arbitrator Appointment",
    h1: "Section 11 Arbitrator Appointment Applications",
    shortTitle: "Section 11 appointment",
    metaDescription:
      "Where the other side will not appoint, we file the Section 11 application and get the tribunal constituted. Call +91-9899686318.",
    keywords: [
      "Section 11 arbitration application",
      "arbitrator appointment lawyer",
      "Section 11 High Court petition",
      "appointment of arbitrator India",
    ],
    provision: "Section 11, Arbitration and Conciliation Act, 1996",
    intro:
      "When the contract's appointment mechanism fails — usually because the other side simply does not respond to the invocation notice — the tribunal has to be constituted by the court. This is the application that does it.",
    whenToAct:
      "Thirty days after serving the Section 21 notice invoking arbitration, if the other side has not agreed on an arbitrator. Before that the application is premature.",
    whatWeDo: [
      "Section 21 notice invoking arbitration and calling for appointment",
      "Section 11 applications before the High Court or Supreme Court",
      "Opposing appointment where no valid arbitration agreement exists",
      "Applications on independence and impartiality under the Fifth and Seventh Schedules",
      "Challenges to an arbitrator's mandate under Section 14",
    ],
    weNeedFromYou: [
      "The contract and the arbitration clause",
      "The Section 21 notice and proof of service",
      "Any reply received, or evidence that none was",
      "A short note on the dispute and the amount claimed",
      "Your preference on the arbitrator's background, if any",
    ],
    process: [
      {
        title: "Invoke properly first",
        detail:
          "A valid Section 21 notice setting out the dispute and proposing an arbitrator is the foundation. A defective invocation is the most common reason a Section 11 application is resisted.",
      },
      {
        title: "Wait the thirty days",
        detail:
          "The right to apply arises once the other side fails to act within thirty days of the request. Applying earlier is premature.",
      },
      {
        title: "File before the right court",
        detail:
          "The Supreme Court for international commercial arbitration; the High Court for domestic. The court's examination is confined to whether, prima facie, an arbitration agreement exists.",
      },
    ],
    forum: [
      "High Court — domestic arbitration",
      "Supreme Court of India — international commercial arbitration",
    ],
    timeline:
      "Commonly three to nine months from filing to appointment, varying considerably by High Court.",
    costDrivers: [
      "Whether the existence of the arbitration agreement is contested",
      "Whether objections on limitation or arbitrability are raised",
      "The number of hearings before the application is disposed of",
    ],
    faqs: [
      {
        question: "When can a Section 11 application be filed?",
        answer:
          "Once the agreed appointment procedure has failed — typically thirty days after a valid Section 21 notice requesting appointment, where the other party has not acted. Filing before that period expires is premature and invites dismissal.",
      },
      {
        question: "What will the court examine?",
        answer:
          "Following the seven-judge ruling in In Re Interplay (2023), the court's scrutiny at the appointment stage is confined to a prima facie examination of whether an arbitration agreement exists. Questions of validity, including stamping, are left to the tribunal under the kompetenz-kompetenz principle.",
      },
    ],
    readAlso: [
      {
        label: "Section 11 after In Re Interplay",
        href: "/insights/section-11-arbitrator-appointment-in-re-interplay",
      },
      { label: "What is Section 11?", href: "/glossary/section-11-arbitration-act" },
    ],
    order: 2,
  },
  {
    slug: "section-34-setting-aside-award",
    parentSlug: "arbitration-alternative-dispute-resolution",
    title: "Section 34 — Setting Aside an Arbitral Award",
    seoTitle: "Section 34 Petition Lawyers Delhi",
    h1: "Section 34 — Setting Aside an Arbitral Award",
    shortTitle: "Section 34 petition",
    metaDescription:
      "Challenging or defending an arbitral award under Section 34 — the three-month limit, the narrow grounds, and stay of enforcement.",
    keywords: [
      "Section 34 petition lawyer Delhi",
      "set aside arbitral award",
      "challenge arbitration award India",
      "Section 34 time limit",
    ],
    provision: "Section 34, Arbitration and Conciliation Act, 1996",
    intro:
      "A Section 34 petition is not an appeal and the court will not re-examine the merits. The grounds are narrow and the time limit is hard: three months, extendable by thirty days on sufficient cause, and not a day beyond.",
    whenToAct:
      "Immediately on receipt of the award. Three months runs from the date you received it, and the only extension available is a further thirty days on sufficient cause.",
    whatWeDo: [
      "Section 34 petitions to set aside domestic awards",
      "Defending awards against challenge, on behalf of award holders",
      "Applications for stay of enforcement under Section 36(3)",
      "Section 37 appeals against orders under Section 34",
      "Section 33 applications for correction or interpretation before the clock runs",
    ],
    weNeedFromYou: [
      "The award, with the date you received it",
      "The arbitration agreement and the pleadings filed in the arbitration",
      "The record of proceedings and the evidence led",
      "Any Section 33 application already made",
      "Correspondence on the arbitrator's appointment and disclosures",
    ],
    process: [
      {
        title: "Fix the limitation on day one",
        detail:
          "Three months from receipt of the award, plus thirty days on sufficient cause. Courts have consistently held there is no power to condone beyond that, so the date of receipt is established first.",
      },
      {
        title: "Identify a ground that exists",
        detail:
          "Incapacity, invalidity of the agreement, lack of proper notice, the award exceeding the scope of submission, improper tribunal composition, or conflict with the public policy of India including patent illegality in domestic awards. Dissatisfaction with the outcome is not a ground.",
      },
      {
        title: "Deal with enforcement separately",
        detail:
          "Since 2015, filing a Section 34 petition does not automatically stay enforcement. A separate application under Section 36(3) is required and the court may impose conditions, commonly a deposit.",
      },
    ],
    forum: [
      "Commercial Court or the Commercial Division of the High Court, depending on the Specified Value",
    ],
    timeline:
      "Petition filed within three months of receipt. Disposal commonly takes one to three years; a Section 37 appeal adds further time.",
    costDrivers: [
      "The size of the arbitral record that must be examined",
      "Whether a stay of enforcement is contested",
      "Whether the matter proceeds to a Section 37 appeal",
    ],
    faqs: [
      {
        question: "What is the time limit to challenge an arbitral award?",
        answer:
          "Three months from the date on which the party making the application received the award, extendable by a further thirty days on sufficient cause shown. Beyond that the court has no power to condone, and the award becomes enforceable.",
      },
      {
        question: "Does filing a Section 34 petition stop enforcement?",
        answer:
          "No, not since the 2015 amendments. Enforcement is not automatically stayed by filing a challenge; a separate application under Section 36(3) must be made, and the court may grant stay subject to conditions such as depositing part or all of the awarded amount.",
      },
      {
        question: "Can the court review the merits of the award?",
        answer:
          "No. Section 34 is not an appeal. The court does not reappreciate evidence or substitute its own view. For domestic awards the patent illegality ground allows limited scrutiny, but an error of fact or a view the court might not have taken is not sufficient.",
      },
    ],
    readAlso: [
      {
        label: "Section 34 challenge — the grounds explained",
        href: "/insights/section-34-challenge-arbitral-award",
      },
      { label: "What is Section 34?", href: "/glossary/section-34-arbitration-act" },
    ],
    order: 3,
  },

  // --------------------------------------------------- Insolvency (3)
  {
    slug: "cirp-process-representation",
    parentSlug: "insolvency-bankruptcy",
    title: "CIRP Process Representation",
    seoTitle: "CIRP Representation Lawyers Delhi",
    h1: "CIRP Process Representation",
    shortTitle: "CIRP representation",
    metaDescription:
      "Representation through the corporate insolvency resolution process — claims, the committee of creditors, and resolution plans.",
    keywords: [
      "CIRP lawyer Delhi",
      "corporate insolvency resolution process",
      "committee of creditors representation",
      "resolution plan NCLT",
    ],
    provision: "Insolvency and Bankruptcy Code, 2016",
    intro:
      "Once CIRP is admitted the clock is fixed and the decisions are commercial as much as legal. We act for creditors protecting a claim, for corporate debtors resisting admission, and for resolution applicants bidding for the business.",
    whenToAct:
      "Before admission if you are the corporate debtor, and within the claim window if you are a creditor. Claims filed late are admitted only at the resolution professional's discretion.",
    whatWeDo: [
      "Filing and proving claims before the resolution professional",
      "Representation in the committee of creditors and on voting",
      "Resisting admission of Section 7 and Section 9 applications",
      "Advising resolution applicants on plan structure and eligibility under Section 29A",
      "Applications before the NCLT during the process, and appeals to the NCLAT",
    ],
    weNeedFromYou: [
      "The debt documents — agreements, invoices, ledgers and default record",
      "The admission order and the public announcement",
      "Correspondence with the resolution professional",
      "For a resolution applicant, the financial and eligibility documents",
    ],
    process: [
      {
        title: "Secure the position at admission",
        detail:
          "On admission a moratorium under Section 14 bars suits, recovery and enforcement. What you can and cannot do changes immediately, and acting in breach of the moratorium has consequences.",
      },
      {
        title: "File and prove the claim",
        detail:
          "Claims are filed in the prescribed form with proof. Whether a claim is financial or operational determines voting rights on the committee, and that classification is frequently contested.",
      },
      {
        title: "Work the commercial decisions",
        detail:
          "The committee's commercial wisdom is given primacy and is subject to limited judicial review, so the outcome is usually shaped in the committee rather than in litigation afterwards.",
      },
    ],
    forum: [
      "National Company Law Tribunal",
      "National Company Law Appellate Tribunal",
    ],
    timeline:
      "CIRP is to be completed within 330 days including extensions and litigation time, though in practice many processes run longer.",
    costDrivers: [
      "Whether the claim classification is contested",
      "The number of applications filed during the process",
      "Whether the matter proceeds to the NCLAT",
    ],
    faqs: [
      {
        question: "What happens when CIRP is admitted?",
        answer:
          "A moratorium under Section 14 comes into force, barring institution or continuation of suits, transfer of assets, and enforcement of security interests. An interim resolution professional takes over management, claims are invited by public announcement, and the committee of creditors is constituted.",
      },
      {
        question: "Does an operational creditor get a vote?",
        answer:
          "Generally not. The committee of creditors comprises financial creditors, who vote in proportion to the debt owed to them. Operational creditors are represented only where the prescribed proportions are met, which is why the financial-versus-operational classification of a claim matters so much.",
      },
    ],
    readAlso: [
      { label: "What is CIRP?", href: "/glossary/cirp" },
      {
        label: "What is the Committee of Creditors?",
        href: "/glossary/committee-of-creditors",
      },
    ],
    order: 4,
  },
  {
    slug: "operational-creditor-petition",
    parentSlug: "insolvency-bankruptcy",
    title: "Operational Creditor Petition before the NCLT",
    seoTitle: "Operational Creditor NCLT Petition",
    h1: "Operational Creditor Petition before the NCLT",
    shortTitle: "Operational creditor petition",
    metaDescription:
      "Section 8 demand notice and Section 9 petition for unpaid operational debt above the one crore threshold. Call +91-9899686318.",
    keywords: [
      "Section 9 IBC petition",
      "operational creditor NCLT",
      "Section 8 demand notice IBC",
      "insolvency petition for unpaid dues",
    ],
    provision: "Insolvency and Bankruptcy Code, 2016 — Sections 8 and 9",
    intro:
      "An operational creditor with an undisputed debt above the threshold can petition to put the debtor into insolvency. It is a powerful lever, but the tribunals have discouraged its use purely as a debt-collection tactic, and an existing dispute will defeat the petition.",
    whenToAct:
      "After the Section 8 demand notice has been served and ten days have passed without payment or a notice of dispute.",
    whatWeDo: [
      "Section 8 demand notices in the prescribed form",
      "Section 9 petitions before the NCLT",
      "Defending Section 9 petitions by establishing a pre-existing dispute",
      "Advising on whether insolvency is the right route at all, against recovery alternatives",
      "Appeals to the NCLAT",
    ],
    weNeedFromYou: [
      "Invoices, purchase orders and proof of delivery or completion",
      "Ledger and statement of account showing the default",
      "Any correspondence from the debtor — particularly anything disputing the debt",
      "Proof that the debt exceeds the statutory threshold",
    ],
    process: [
      {
        title: "Test for a pre-existing dispute first",
        detail:
          "If the debtor raised a quality, delay or counter-claim dispute before the demand notice, the petition will be rejected. This is the single most common reason Section 9 petitions fail, and it is assessed before anything is filed.",
      },
      {
        title: "Serve the Section 8 notice",
        detail:
          "In the prescribed form, giving ten days to pay or to bring an existing dispute to notice.",
      },
      {
        title: "File the petition",
        detail:
          "With the invoices, proof of delivery, the demand notice and an affidavit that no notice of dispute was received.",
      },
    ],
    forum: [
      "National Company Law Tribunal",
      "National Company Law Appellate Tribunal",
    ],
    timeline:
      "Ten days after the Section 8 notice before filing. Admission commonly takes three to twelve months depending on bench load and whether a dispute is alleged.",
    costDrivers: [
      "Whether a pre-existing dispute is raised, which converts the matter into a contested hearing",
      "The number of adjournments before admission",
      "Whether the debtor settles, which happens in a material proportion of cases",
    ],
    faqs: [
      {
        question: "What is the minimum amount for an IBC petition?",
        answer:
          "The threshold for initiating a corporate insolvency resolution process is one crore rupees. Below that the Code is not available and the remedy lies in a civil or summary suit, arbitration, or the MSMED route if you are a registered micro or small enterprise.",
      },
      {
        question: "What defeats a Section 9 petition?",
        answer:
          "A pre-existing dispute. If the corporate debtor can show that a genuine dispute over the debt existed before the Section 8 demand notice was received — on quality, delay, or a counter-claim — the petition must be rejected. The dispute need not be proved, only shown to be genuine and not spurious.",
      },
    ],
    readAlso: [
      { label: "What is an operational creditor?", href: "/glossary/operational-creditor" },
      { label: "What is CIRP?", href: "/glossary/cirp" },
    ],
    order: 5,
  },
  {
    slug: "nclt-filing-and-representation",
    parentSlug: "insolvency-bankruptcy",
    title: "NCLT Filing and Representation",
    seoTitle: "NCLT Lawyers in Delhi",
    h1: "NCLT Filing & Representation",
    shortTitle: "NCLT representation",
    metaDescription:
      "Filing and appearing before the NCLT — insolvency, oppression and mismanagement, compromises and company petitions. Call +91-9899686318.",
    keywords: [
      "NCLT lawyer Delhi",
      "NCLT filing procedure",
      "oppression and mismanagement petition",
      "NCLT representation India",
    ],
    provision: "Companies Act, 2013; Insolvency and Bankruptcy Code, 2016",
    intro:
      "The NCLT hears more than insolvency: oppression and mismanagement, compromises and arrangements, revival of struck-off companies, and a range of company petitions. We file and appear across that jurisdiction.",
    whenToAct:
      "As soon as the cause of action arises. Several NCLT remedies carry their own limitation, and delay is routinely taken as a ground of objection.",
    whatWeDo: [
      "Insolvency applications under Sections 7, 9 and 10",
      "Oppression and mismanagement petitions under Sections 241 and 242",
      "Schemes of compromise, arrangement and amalgamation",
      "Restoration of struck-off companies under Section 252",
      "Appeals to the NCLAT",
    ],
    weNeedFromYou: [
      "The company's incorporation and filing record",
      "Board and shareholder resolutions relevant to the dispute",
      "Shareholding pattern and share transfer records",
      "The documents underlying the claim or grievance",
    ],
    process: [
      {
        title: "Establish standing and threshold",
        detail:
          "Oppression petitions require the prescribed shareholding or members, or a waiver from the Tribunal. Insolvency applications require the debt threshold. Standing is settled before filing.",
      },
      {
        title: "File in the prescribed form",
        detail:
          "Each remedy has its own form, fee and annexure requirements under the NCLT Rules. Defective filings are returned and cost weeks.",
      },
      {
        title: "Appear and prosecute",
        detail:
          "Matters proceed through admission, replies, rejoinders and hearing, with interim applications as the facts require.",
      },
    ],
    forum: [
      "National Company Law Tribunal, New Delhi and other benches",
      "National Company Law Appellate Tribunal",
    ],
    timeline:
      "Varies widely by remedy. Restoration petitions commonly six to twelve months; oppression petitions often considerably longer.",
    costDrivers: [
      "The nature of the remedy and the number of parties",
      "Whether interim relief is sought and contested",
      "The volume of corporate records to be examined",
    ],
    faqs: [
      {
        question: "What matters does the NCLT hear?",
        answer:
          "Corporate insolvency under the IBC, oppression and mismanagement under Sections 241 and 242 of the Companies Act, schemes of compromise and arrangement, restoration of struck-off companies under Section 252, class actions, and a range of other company petitions.",
      },
      {
        question: "Who can file an oppression and mismanagement petition?",
        answer:
          "Members holding not less than one-tenth of the issued share capital, or not less than one hundred members or one-tenth of the total number of members, whichever is less, in a company having share capital. The Tribunal has power to waive these requirements in appropriate cases.",
      },
    ],
    readAlso: [
      { label: "What is CIRP?", href: "/glossary/cirp" },
      { label: "Strike-off and revival before the NCLT", href: "/services/company-registration-roc-compliance/company-strike-off-revival-nclt" },
    ],
    order: 6,
  },
  {
    slug: "sarfaesi-possession-section-13",
    parentSlug: "banking-finance",
    title: "SARFAESI Possession under Section 13",
    seoTitle: "SARFAESI Section 13 Possession",
    h1: "SARFAESI Possession Proceedings under Section 13",
    shortTitle: "SARFAESI possession",
    metaDescription:
      "Section 13(2) demand notices, symbolic and physical possession, and Section 14 applications to the Magistrate. We act for lenders and borrowers.",
    keywords: [
      "SARFAESI Section 13 notice",
      "symbolic possession SARFAESI",
      "Section 14 District Magistrate application",
      "SARFAESI lawyer Delhi",
    ],
    provision: "Sections 13 and 14, SARFAESI Act, 2002",
    intro:
      "Enforcement of a security interest without going to court \u2014 the lender's fastest route to a secured asset, and the borrower's shortest window to stop it. We act on both sides of these proceedings.",
    whenToAct:
      "For a lender, once the account is classified a non-performing asset. For a borrower, the day the Section 13(2) demand notice arrives \u2014 the sixty-day period runs from service and representations under Section 13(3A) have to be made inside it.",
    whatWeDo: [
      "Section 13(2) demand notices and the computation behind them",
      "Replies and representations under Section 13(3A) for borrowers",
      "Taking symbolic and physical possession under Section 13(4)",
      "Section 14 applications to the District Magistrate for assistance",
      "Sale notices, auction process and challenges to valuation",
      "Defending possession where the security interest or the classification is disputed",
    ],
    weNeedFromYou: [
      "The loan and security documents, including the mortgage deed",
      "The account statement and the NPA classification date",
      "The Section 13(2) notice and proof of its service",
      "Any representation already made and the reply received",
      "The title documents and valuation reports for the secured asset",
    ],
    process: [
      {
        title: "Fix the sixty-day clock",
        detail:
          "Everything turns on the date the Section 13(2) notice was served. For a borrower that date sets the window for a representation; for a lender it sets when possession can lawfully follow.",
      },
      {
        title: "Representation before possession, not after",
        detail:
          "A Section 13(3A) representation must be considered and replied to with reasons. A borrower who waits until possession is taken has lost the cheapest point of intervention.",
      },
      {
        title: "Possession, then the Magistrate if needed",
        detail:
          "Symbolic possession is usually taken first. Where physical possession is resisted, a Section 14 application asks the District Magistrate to assist, and that application has its own procedural requirements.",
      },
    ],
    forum: [
      "Debts Recovery Tribunal \u2014 securitisation applications under Section 17",
      "District Magistrate or Chief Metropolitan Magistrate \u2014 Section 14 assistance",
      "High Court \u2014 writ jurisdiction in limited circumstances",
    ],
    timeline:
      "Sixty days from the Section 13(2) notice before possession can be taken; Section 14 applications commonly take several weeks to months depending on the district.",
    costDrivers: [
      "Whether possession is resisted and physical possession becomes necessary",
      "Whether the borrower files a securitisation application under Section 17",
      "The number of secured assets and whether they are in different districts",
      "Disputes over valuation and the conduct of the auction",
    ],
    faqs: [
      {
        question: "How long does a borrower have after a SARFAESI Section 13(2) notice?",
        answer:
          "Sixty days from service of the notice. Within that period the borrower may make a representation or objection under Section 13(3A), which the secured creditor must consider and reply to with reasons. Possession under Section 13(4) can follow once the sixty days expire.",
      },
      {
        question: "Can SARFAESI possession be challenged?",
        answer:
          "Yes, by a securitisation application to the Debts Recovery Tribunal under Section 17, within the period prescribed from the measure complained of. Common grounds include a defective notice, wrong NPA classification, a representation not properly considered, or the asset falling outside the Act.",
      },
      {
        question: "What is the difference between symbolic and physical possession?",
        answer:
          "Symbolic possession is a formal act \u2014 a notice affixed at the property \u2014 asserting the secured creditor's right without displacing the occupant. Physical possession actually removes the occupant and usually requires the assistance of the District Magistrate under Section 14 where it is resisted.",
      },
      {
        question: "Does a writ petition lie against SARFAESI action?",
        answer:
          "Only in limited circumstances. Courts generally require the borrower to use the statutory remedy under Section 17 before the Tribunal, and entertain writ petitions only where there is a jurisdictional defect or a clear violation of natural justice.",
      },
    ],
    readAlso: [
      { label: "SARFAESI Act \u2014 glossary", href: "/glossary/sarfaesi-act" },
      { label: "Debts Recovery Tribunal \u2014 glossary", href: "/glossary/debt-recovery-tribunal-drt" },
      { label: "Recovering money \u2014 the options compared", href: "/guides/money-recovery-options-compared" },
    ],
    order: 7,
  },
  {
    slug: "drt-securitisation-application-section-17",
    parentSlug: "banking-finance",
    title: "Securitisation Application before the DRT",
    seoTitle: "DRT Securitisation Application",
    h1: "Securitisation Applications under Section 17",
    shortTitle: "Section 17 DRT application",
    metaDescription:
      "The borrower's statutory remedy against SARFAESI measures \u2014 filed before the Debts Recovery Tribunal, with stay, limitation and pre-deposit all in issue.",
    keywords: [
      "Section 17 securitisation application",
      "DRT application against SARFAESI",
      "stay of SARFAESI possession",
      "DRT lawyer Delhi",
    ],
    provision: "Section 17, SARFAESI Act, 2002",
    intro:
      "The borrower's remedy once a secured creditor has taken a measure under Section 13(4). It is a statutory application to the Debts Recovery Tribunal, and it is the route courts expect to be used before any writ petition.",
    whenToAct:
      "As soon as a measure under Section 13(4) is taken \u2014 typically possession. Limitation runs from the measure complained of, and an application filed after possession has been handed to an auction purchaser is a far harder case.",
    whatWeDo: [
      "Securitisation applications under Section 17 and interim stay applications",
      "Challenges to NPA classification and to the computation of dues",
      "Objections to the conduct of a sale or auction and to valuation",
      "Applications for restoration of possession where measures are set aside",
      "Appeals to the Debts Recovery Appellate Tribunal under Section 18",
      "Acting for secured creditors defending these applications",
    ],
    weNeedFromYou: [
      "The Section 13(2) notice and the possession notice",
      "Loan documents, security documents and the account statement",
      "Your representation under Section 13(3A) and the creditor's reply",
      "Any sale or auction notice already published",
      "Proof of payments made and of any settlement discussions",
    ],
    process: [
      {
        title: "File before the asset is sold",
        detail:
          "The practical value of this remedy falls sharply once a sale is confirmed and a third-party purchaser acquires rights. Speed matters more here than in most litigation.",
      },
      {
        title: "Press the stay application properly",
        detail:
          "Interim protection is where the application is won or lost in the short term. The Tribunal will look at the strength of the challenge and frequently at whether the borrower is willing to deposit.",
      },
      {
        title: "Attack the measure, not the debt",
        detail:
          "The Tribunal is examining whether the SARFAESI measures were lawfully taken. A case built on inability to pay rather than on a defect in the process rarely succeeds.",
      },
    ],
    forum: [
      "Debts Recovery Tribunal \u2014 Section 17 applications",
      "Debts Recovery Appellate Tribunal \u2014 Section 18 appeals, subject to pre-deposit",
    ],
    timeline:
      "Interim relief is usually heard within weeks of filing; final disposal commonly takes several months to over a year depending on the Tribunal's list.",
    costDrivers: [
      "Whether urgent interim relief has to be pressed",
      "Whether the NPA classification and account computation are disputed",
      "Whether an auction has already taken place",
      "Whether the matter proceeds to appeal, which carries a statutory pre-deposit",
    ],
    faqs: [
      {
        question: "What is a securitisation application?",
        answer:
          "An application under Section 17 of the SARFAESI Act, 2002 by which a borrower or any aggrieved person challenges measures taken by a secured creditor under Section 13(4), such as taking possession or selling the secured asset. It is filed before the Debts Recovery Tribunal.",
      },
      {
        question: "Can the DRT stay a SARFAESI possession?",
        answer:
          "Yes, the Tribunal can grant interim relief, including staying further measures or restoring possession. Relief is discretionary and the Tribunal commonly weighs the strength of the challenge against the borrower's willingness to deposit part of the dues.",
      },
      {
        question: "Is there a pre-deposit to appeal a DRT order?",
        answer:
          "Yes. An appeal to the Debts Recovery Appellate Tribunal under Section 18 requires a statutory pre-deposit of a proportion of the debt, which the Appellate Tribunal may reduce in recorded circumstances but cannot waive entirely.",
      },
      {
        question: "Should I file a writ petition instead?",
        answer:
          "Generally not as a first step. Courts expect the statutory remedy under Section 17 to be exhausted, and entertain writ petitions against SARFAESI action only where there is a jurisdictional defect or a clear breach of natural justice.",
      },
    ],
    readAlso: [
      { label: "Debts Recovery Tribunal \u2014 glossary", href: "/glossary/debt-recovery-tribunal-drt" },
      { label: "SARFAESI Act \u2014 glossary", href: "/glossary/sarfaesi-act" },
      { label: "SARFAESI possession under Section 13", href: "/practice-areas/banking-finance/sarfaesi-possession-section-13" },
    ],
    order: 8,
  },
  {
    slug: "rera-complaint-builder-delay",
    parentSlug: "real-estate-urban-development",
    title: "RERA Complaints for Delayed Possession",
    seoTitle: "RERA Complaint for Delay",
    h1: "RERA Complaints for Delayed Possession",
    shortTitle: "RERA delay complaint",
    metaDescription:
      "Filing a RERA complaint against a builder for delayed possession \u2014 refund with interest, or possession with compensation for the period of delay.",
    keywords: [
      "RERA complaint builder delay",
      "delayed possession refund RERA",
      "RERA complaint filing Delhi NCR",
      "builder buyer dispute lawyer",
    ],
    provision: "Sections 18 and 31, Real Estate (Regulation and Development) Act, 2016",
    intro:
      "Where a builder has missed the possession date in the agreement, the allottee can either withdraw and claim a refund with interest, or stay in the project and claim compensation for every month of delay. We file and argue these complaints.",
    whenToAct:
      "Once the date for possession stated in the builder-buyer agreement has passed. There is no need to wait for a further promise or an extension letter \u2014 those commonly only delay the claim further.",
    whatWeDo: [
      "Complaints before the State Real Estate Regulatory Authority",
      "Claims for refund with interest where the allottee withdraws",
      "Claims for delay compensation where the allottee continues in the project",
      "Challenges to one-sided clauses in the builder-buyer agreement",
      "Execution of RERA orders where the builder does not pay",
      "Appeals to the Real Estate Appellate Tribunal",
    ],
    weNeedFromYou: [
      "The builder-buyer agreement and the allotment letter",
      "All payment receipts and the demand letters you have paid against",
      "The project's RERA registration particulars",
      "Any correspondence about the possession date and extensions",
      "The current status of construction, with photographs if you have them",
    ],
    process: [
      {
        title: "Decide refund or possession first",
        detail:
          "The two remedies lead in different directions and the complaint is drafted differently for each. Withdrawing claims a refund with interest; continuing claims compensation for the delay. The decision should be commercial, not emotional.",
      },
      {
        title: "Fix the agreed possession date on the documents",
        detail:
          "The whole claim rests on the date in the agreement and what has been paid against it. Grace periods and force majeure clauses are where builders defend, so they are read closely at the outset.",
      },
      {
        title: "File, and plan for execution",
        detail:
          "An order is not money. Builders in distress frequently do not pay, so the execution route and the builder's other projects and assets are considered when the complaint is filed, not afterwards.",
      },
    ],
    forum: [
      "State Real Estate Regulatory Authority \u2014 complaints under Section 31",
      "Adjudicating Officer \u2014 where compensation is claimed",
      "Real Estate Appellate Tribunal \u2014 appeals",
    ],
    timeline:
      "RERA complaints are intended to be decided expeditiously and frequently conclude within months; execution against an unwilling builder commonly takes considerably longer.",
    costDrivers: [
      "Whether the claim is for refund or for continuing compensation",
      "Whether the builder disputes the agreed possession date or relies on force majeure",
      "Whether execution proceedings become necessary",
      "Whether the matter proceeds to the Appellate Tribunal",
    ],
    faqs: [
      {
        question: "What can I claim if a builder delays possession?",
        answer:
          "Under Section 18 of the Real Estate (Regulation and Development) Act, 2016 you may either withdraw from the project and claim a refund of amounts paid with interest, or continue and claim interest for every month of delay until possession is handed over. The choice is yours, not the builder's.",
      },
      {
        question: "Where is a RERA complaint filed?",
        answer:
          "Before the Real Estate Regulatory Authority of the state in which the project is registered. In the NCR that means separate authorities for Delhi, Haryana and Uttar Pradesh, and the project's location rather than the buyer's residence governs.",
      },
      {
        question: "Does a force majeure clause excuse the delay?",
        answer:
          "Only to the extent it genuinely applies and was properly invoked. Authorities examine whether the event actually prevented construction and for how long, and routinely reject blanket reliance on generic clauses to cover years of delay.",
      },
      {
        question: "What if the builder does not pay the RERA order?",
        answer:
          "The order is executed as a recovery, and amounts due can be recovered as arrears of land revenue. Execution against a distressed builder is where most of the practical difficulty lies, which is why it is planned for at the filing stage.",
      },
    ],
    readAlso: [
      { label: "RERA \u2014 glossary", href: "/glossary/rera" },
      { label: "Real Estate Appellate Tribunal \u2014 glossary", href: "/glossary/real-estate-appellate-tribunal" },
      { label: "Legal notice to a builder for delayed possession \u2014 format", href: "/formats/legal-notice-builder-delayed-possession-format" },
    ],
    order: 9,
  },
  {
    slug: "oppression-mismanagement-nclt",
    parentSlug: "corporate-commercial",
    title: "Oppression and Mismanagement Petitions",
    seoTitle: "Oppression and Mismanagement",
    h1: "Oppression and Mismanagement Petitions before the NCLT",
    shortTitle: "Oppression & mismanagement",
    metaDescription:
      "Minority shareholder remedies under Sections 241 and 242 \u2014 exclusion from management, dilution of shareholding, and diversion of company funds.",
    keywords: [
      "oppression and mismanagement petition",
      "Section 241 242 Companies Act",
      "minority shareholder rights India",
      "NCLT shareholder dispute lawyer",
    ],
    provision: "Sections 241 and 242, Companies Act, 2013",
    intro:
      "The statutory remedy where those in control of a company run its affairs in a manner oppressive to other members, or prejudicial to the company itself. Most of these petitions arise between founders who are no longer speaking.",
    whenToAct:
      "When shareholding is being diluted by an allotment you were excluded from, when board meetings are being held without proper notice, or when company funds are being applied for the benefit of those in control. Acting before an allotment is completed is materially easier than unwinding it afterwards.",
    whatWeDo: [
      "Petitions under Sections 241 and 242 before the National Company Law Tribunal",
      "Urgent applications to restrain allotments, transfers or disposal of assets",
      "Challenges to board and general meeting proceedings for want of notice",
      "Claims for the purchase of a minority holding at fair value",
      "Investigation applications and claims for the return of diverted funds",
      "Acting for the company and the majority in defending such petitions",
    ],
    weNeedFromYou: [
      "The memorandum, articles and any shareholders' agreement",
      "The current and historical shareholding pattern",
      "Notices and minutes of the board and general meetings in issue",
      "The company's filed financial statements and relevant ROC filings",
      "Correspondence recording your exclusion or your objections",
    ],
    process: [
      {
        title: "Secure the position before it changes",
        detail:
          "The most common tactic is dilution. An urgent application restraining a proposed allotment or transfer preserves the petitioner's position while the substantive case proceeds.",
      },
      {
        title: "Plead specific acts, not a breakdown of trust",
        detail:
          "The Tribunal looks for identified acts that are oppressive or prejudicial. A petition framed as a general falling-out between promoters, without specific transactions and dates, does not succeed.",
      },
      {
        title: "Decide what outcome you actually want",
        detail:
          "Reinstatement to the board, an unwinding of transactions, or an exit at fair value are different cases and are pleaded differently. Deciding early shapes everything, including whether valuation evidence is needed.",
      },
    ],
    forum: [
      "National Company Law Tribunal \u2014 petitions under Sections 241 and 242",
      "National Company Law Appellate Tribunal \u2014 appeals",
    ],
    timeline:
      "Interim applications are commonly heard within weeks; contested petitions typically run for a year or more, and longer where valuation is disputed.",
    costDrivers: [
      "Whether urgent interim relief is required at the outset",
      "The volume of corporate records and transactions in issue",
      "Whether valuation evidence is needed for an exit remedy",
      "Whether parallel proceedings \u2014 civil, criminal or arbitration \u2014 are running",
    ],
    faqs: [
      {
        question: "Who can file an oppression and mismanagement petition?",
        answer:
          "Members meeting the shareholding or numerical thresholds in Section 244 of the Companies Act, 2013. The Tribunal has power to waive those requirements in an appropriate case, and a waiver application is commonly filed alongside the petition where the threshold is not met.",
      },
      {
        question: "What counts as oppression?",
        answer:
          "Conduct by those in control that is burdensome, harsh and wrongful towards a member in their capacity as a member \u2014 for example exclusion from management contrary to an understanding, dilution of shareholding through an allotment the member was shut out of, or siphoning of company funds.",
      },
      {
        question: "Can the NCLT order the majority to buy out the minority?",
        answer:
          "Yes. Section 242 gives the Tribunal wide powers, including ordering the purchase of a member's shares by other members or by the company. An exit at fair value is frequently the practical outcome where the relationship between promoters has broken down irretrievably.",
      },
      {
        question: "Is an arbitration clause a bar to such a petition?",
        answer:
          "Generally no. The statutory jurisdiction of the Tribunal over oppression and mismanagement is not ordinarily displaced by an arbitration clause, though genuinely contractual disputes dressed up as oppression may be referred to arbitration.",
      },
    ],
    readAlso: [
      { label: "Director Identification Number \u2014 glossary", href: "/glossary/director-identification-number" },
      { label: "ROC annual compliance calendar", href: "/guides/roc-annual-compliance-calendar" },
      { label: "Company strike off and revival", href: "/services/company-registration-roc-compliance/company-strike-off-revival-nclt" },
    ],
    order: 10,
  },
  {
    slug: "commercial-suit-commercial-courts",
    parentSlug: "dispute-resolution-litigation",
    title: "Commercial Suits under the Commercial Courts Act",
    seoTitle: "Commercial Court Suits",
    h1: "Commercial Suits under the Commercial Courts Act",
    shortTitle: "Commercial suits",
    metaDescription:
      "Filing and defending commercial disputes above the specified value \u2014 pre-institution mediation, strict timelines, and no second chance on documents.",
    keywords: [
      "commercial courts act suit",
      "commercial suit filing Delhi",
      "pre-institution mediation commercial",
      "specified value commercial dispute",
    ],
    provision: "Commercial Courts Act, 2015",
    intro:
      "Commercial disputes above the specified value are tried under a procedure materially stricter than an ordinary suit \u2014 compressed timelines, mandatory disclosure, and a rule that documents not filed with the pleadings are generally not admitted later.",
    whenToAct:
      "Before issuing proceedings. Pre-institution mediation is mandatory unless urgent interim relief is sought, and the documents filed with the plaint largely fix the case you are able to run.",
    whatWeDo: [
      "Pre-institution mediation under Section 12A and applications where urgent relief is needed",
      "Drafting and filing commercial suits with the required statement of truth and disclosure",
      "Applications for interim relief, attachment and injunction",
      "Summary judgment applications under Order XIII-A",
      "Case management hearings and the timetable to trial",
      "Defending commercial suits, including on jurisdiction and specified value",
    ],
    weNeedFromYou: [
      "The contract and all amendments or purchase orders",
      "Invoices, delivery documents and the statement of account",
      "The complete correspondence, including anything unhelpful to you",
      "Any written acknowledgement of the debt or of the breach",
      "A chronology of events with dates, as far as you can reconstruct it",
    ],
    process: [
      {
        title: "Assemble the documents before drafting",
        detail:
          "Under this procedure documents not filed with the pleadings are generally shut out. The usual order of work \u2014 file first, gather later \u2014 does real damage here.",
      },
      {
        title: "Deal with pre-institution mediation",
        detail:
          "Mediation under Section 12A is a condition precedent unless urgent interim relief is contemplated. Suits filed without it, where no urgency is made out, are liable to be rejected.",
      },
      {
        title: "Use the timetable rather than resist it",
        detail:
          "Case management fixes dates for the whole life of the suit. A defendant who misses the window for a written statement loses the right to file it, which is a far harsher consequence than in an ordinary suit.",
      },
    ],
    forum: [
      "Commercial Court at district level \u2014 disputes of specified value",
      "Commercial Division of the High Court \u2014 where the High Court has original jurisdiction",
      "Commercial Appellate Division \u2014 appeals",
    ],
    timeline:
      "The Act contemplates a compressed timetable with written statements within a fixed outer limit and trial on a case-managed schedule; in practice the gain over an ordinary suit is real but varies by court.",
    costDrivers: [
      "Whether urgent interim relief is sought at the outset",
      "The volume of documents requiring disclosure and inspection",
      "Whether a summary judgment application is viable",
      "The number of witnesses and the length of trial",
    ],
    faqs: [
      {
        question: "What is a commercial dispute under the Act?",
        answer:
          "A dispute of the kinds listed in Section 2(1)(c) of the Commercial Courts Act, 2015 \u2014 including ordinary transactions of merchants, construction and infrastructure contracts, joint ventures, intellectual property and distribution agreements \u2014 where the subject matter meets the specified value.",
      },
      {
        question: "Is pre-institution mediation compulsory?",
        answer:
          "Yes, under Section 12A, unless the suit contemplates urgent interim relief. A suit filed without it, where no urgency is genuinely made out, is liable to be rejected \u2014 and courts examine whether the claim of urgency is real.",
      },
      {
        question: "What happens if the written statement is filed late?",
        answer:
          "Under the commercial regime the right to file is forfeited once the outer limit expires, and the court has no discretion to extend it further. This is materially stricter than an ordinary suit and is the single most common way defendants lose ground.",
      },
      {
        question: "Can documents be filed later?",
        answer:
          "Generally not. Documents in a party's power and possession must be filed with the pleadings, and leave to file later is granted only on establishing reasonable cause for the earlier non-disclosure.",
      },
    ],
    readAlso: [
      { label: "Commercial Courts Act \u2014 glossary", href: "/glossary/commercial-courts-act" },
      { label: "Order 37 summary suit \u2014 glossary", href: "/glossary/order-37-summary-suit" },
      { label: "Recovering money \u2014 the options compared", href: "/guides/money-recovery-options-compared" },
    ],
    order: 11,
  },
  {
    slug: "temporary-injunction-order-39",
    parentSlug: "dispute-resolution-litigation",
    title: "Temporary Injunctions under Order 39",
    seoTitle: "Temporary Injunction Order 39",
    h1: "Temporary Injunctions under Order 39",
    shortTitle: "Temporary injunction",
    metaDescription:
      "Urgent orders restraining a transfer, a construction or a breach while a suit is pending \u2014 what a court weighs, and what defeats an application.",
    keywords: [
      "temporary injunction Order 39",
      "stay order property transfer",
      "interim injunction CPC",
      "injunction lawyer Delhi",
    ],
    provision: "Order XXXIX Rules 1 and 2, Code of Civil Procedure, 1908",
    intro:
      "An order restraining the other side from doing something \u2014 transferring a property, continuing a construction, invoking a guarantee, acting on a terminated contract \u2014 while the suit is decided. Won or lost almost entirely in the first hearing.",
    whenToAct:
      "Immediately. These applications turn on urgency, and delay between learning of the threatened act and applying is the most common reason relief is refused.",
    whatWeDo: [
      "Applications under Order XXXIX Rules 1 and 2, with ex parte relief where justified",
      "Applications restraining alienation, construction or encashment of guarantees",
      "Opposing injunctions, including on suppression and delay",
      "Applications for attachment before judgment under Order XXXVIII Rule 5",
      "Contempt and enforcement where an injunction is breached",
      "Appeals against orders granting or refusing injunction",
    ],
    weNeedFromYou: [
      "The document creating the right you are protecting \u2014 title, contract or agreement",
      "Evidence of the threatened act and the date you learned of it",
      "Any notice or correspondence already exchanged",
      "Details of any parallel proceedings between the parties",
      "A frank account of anything unhelpful, which will emerge anyway",
    ],
    process: [
      {
        title: "Establish all three limbs, not one",
        detail:
          "A prima facie case, the balance of convenience, and irreparable harm that damages cannot remedy. Applications fail most often on the third \u2014 a loss that can be compensated in money is not irreparable.",
      },
      {
        title: "Disclose everything",
        detail:
          "On an ex parte application the duty of full and frank disclosure is strict. An injunction obtained by suppressing a material fact is liable to be vacated on that ground alone, regardless of the merits.",
      },
      {
        title: "Move immediately",
        detail:
          "Delay is read as an admission that the matter is not urgent. An applicant who waited weeks after learning of a threatened transfer has largely answered the question against themselves.",
      },
    ],
    forum: [
      "Civil courts \u2014 applications in a pending suit",
      "Commercial Courts \u2014 where the dispute is of specified value",
      "High Court \u2014 appeals against orders under Order XLIII",
    ],
    timeline:
      "Ex parte relief can be granted on the day of filing in a genuinely urgent matter; an application contested on notice is commonly decided over several hearings.",
    costDrivers: [
      "Whether ex parte relief is sought and then contested",
      "Whether the application is opposed on suppression or delay",
      "The evidence needed to establish irreparable harm",
      "Whether the order is appealed",
    ],
    faqs: [
      {
        question: "What does a court consider before granting a temporary injunction?",
        answer:
          "Three things together: whether there is a prima facie case, where the balance of convenience lies, and whether refusing the injunction would cause irreparable harm that an award of damages could not remedy. All three must be satisfied, and the third is where most applications fail.",
      },
      {
        question: "Can an injunction be granted without hearing the other side?",
        answer:
          "Yes, ex parte, where the object of granting the injunction would be defeated by delay. The applicant owes a strict duty of full and frank disclosure, and the court will ordinarily require notice to be served and the matter heard shortly afterwards.",
      },
      {
        question: "What happens if an injunction is disobeyed?",
        answer:
          "The court may order attachment of property and, in a serious case, detention. Breach of an injunction is treated seriously because the order exists precisely to hold the position while the dispute is decided.",
      },
      {
        question: "Does delay in applying matter?",
        answer:
          "Considerably. These applications rest on urgency, and an applicant who delayed after learning of the threatened act invites the inference that no urgency exists. It is among the most common reasons relief is refused.",
      },
    ],
    readAlso: [
      { label: "Interim relief \u2014 glossary", href: "/glossary/interim-relief" },
      { label: "Section 9 interim relief \u2014 the arbitration equivalent", href: "/guides/section-9-interim-relief-guide" },
      { label: "Commercial suits under the Commercial Courts Act", href: "/practice-areas/dispute-resolution-litigation/commercial-suit-commercial-courts" },
    ],
    order: 12,
  },

  // --------------------------------------------- W7-08: Month 4, 6 pages
  //
  // Two of these fill practice areas that had no supporting page at all
  // (labour and employment, intellectual property). Two answer queries the
  // search data shows arriving and landing nowhere useful — "section 17 of
  // arbitration and conciliation act" at position 53 on 26 impressions, and
  // "interim relief" at 26.7. One pairs with the STK-1 notice page built in
  // W6-01, which tells a reader their company can be restored but had no page
  // explaining how.
  {
    slug: "section-17-interim-relief-tribunal",
    parentSlug: "arbitration-alternative-dispute-resolution",
    title: "Interim Relief from the Tribunal under Section 17",
    seoTitle: "Section 17 Interim Relief",
    h1: "Interim Relief from the Arbitral Tribunal under Section 17",
    shortTitle: "Section 17 relief",
    metaDescription:
      "Once the tribunal is constituted, Section 9 closes and Section 17 opens. The same powers as a court, and an order enforceable as a decree.",
    keywords: [
      "Section 17 arbitration interim relief",
      "tribunal interim order enforcement",
      "Section 9 vs Section 17",
      "interim measures arbitral tribunal",
    ],
    provision: "Section 17, Arbitration and Conciliation Act, 1996",
    intro:
      "Section 17 gives the arbitral tribunal the same power to grant interim measures that a court has under Section 9, and since the 2015 amendment an order under it is enforceable in the same manner as an order of the court. The practical consequence is that once the tribunal exists, it — and not the court — is where an application for protection belongs.",
    whenToAct:
      "As soon as the tribunal is constituted, and before the asset or the status quo you are protecting has moved. Section 9(3) bars the court from entertaining an application once the tribunal is in place unless the Section 17 remedy would not be efficacious, so an application filed in the wrong forum simply loses time.",
    whatWeDo: [
      "Applications to the tribunal for security for the claim, injunction or preservation of property",
      "Applications for interim payment and for appointment of a receiver",
      "Enforcement of a Section 17 order as if it were an order of the court",
      "Applications under Section 9 where the tribunal is not yet constituted, and the transition between the two",
      "Opposing interim applications, including on the ground that the relief pre-judges the award",
      "Appeals under Section 37(2)(b) against an order granting or refusing relief",
    ],
    weNeedFromYou: [
      "The arbitration agreement and the notice invoking arbitration",
      "The order constituting the tribunal, or the correspondence appointing it",
      "Evidence of the asset, the threatened dealing with it, and the date you learned of it",
      "Any Section 9 application already filed, and the order on it",
      "The financial position of the other side, where security is the relief sought",
    ],
    process: [
      {
        title: "Confirm the tribunal is seized",
        detail:
          "Section 17 is available only once the tribunal is constituted and until the award is made. Before constitution the application is under Section 9; after the award, enforcement of the award itself is the remedy.",
      },
      {
        title: "Ask for something the tribunal can give",
        detail:
          "The tribunal's powers mirror Section 9 but bind only the parties before it. An order affecting a third party — a bank, a purchaser, a registrar — is frequently better sought from the court, and that is one of the situations in which Section 9(3) still permits it.",
      },
      {
        title: "Enforce it as a decree",
        detail:
          "Since 2015 an order under Section 17 is enforceable as an order of the court under the Code of Civil Procedure, and breach is dealt with as contempt. That is what converts the tribunal's order from a direction into a remedy.",
      },
    ],
    forum: [
      "The arbitral tribunal, once constituted",
      "The court under Section 9 before constitution, or where Section 17 relief would not be efficacious",
      "The High Court or the court of appeal under Section 37(2)(b)",
    ],
    timeline:
      "Tribunals ordinarily hear interim applications within weeks and frequently at the first procedural hearing. Enforcement of the order follows the execution timeline of the court in which it is enforced.",
    costDrivers: [
      "Whether the tribunal is already constituted or a Section 11 application is needed first",
      "The number of assets and jurisdictions involved",
      "Whether third parties must be bound, which may require a parallel court application",
      "Whether the order is complied with or has to be enforced",
    ],
    faqs: [
      {
        question: "What is the difference between Section 9 and Section 17?",
        answer:
          "They grant the same interim powers; the difference is who exercises them and when. Section 9 is an application to the court, available before the arbitration begins, during it, and after the award but before enforcement. Section 17 is an application to the tribunal and is available only between constitution and the award. Section 9(3) bars the court from entertaining an application once the tribunal is constituted unless it finds that the Section 17 remedy would not be efficacious — so after constitution, the tribunal is the default forum.",
      },
      {
        question: "Can a Section 17 order actually be enforced?",
        answer:
          "Yes. Before the 2015 amendment it could not be directly enforced, which was the main criticism of the provision. Section 17(2) now makes an order of the tribunal enforceable in the same manner as an order of the court under the Code of Civil Procedure, and non-compliance is dealt with as contempt. That change is why the provision is now used rather than bypassed.",
      },
      {
        question: "We need an order against the other side's bank. Can the tribunal give it?",
        answer:
          "Not directly. The tribunal's jurisdiction comes from the arbitration agreement and binds only the parties to it, so an order operating against a bank, a sub-registrar or a purchaser is beyond it. That is one of the clearer cases in which Section 17 relief would not be efficacious, and a Section 9 application to the court remains available notwithstanding that the tribunal is constituted.",
      },
    ],
    readAlso: [
      { label: "Section 9 interim relief", href: "/practice-areas/arbitration-alternative-dispute-resolution/section-9-interim-relief" },
      { label: "Section 9 interim relief guide", href: "/guides/section-9-interim-relief-guide" },
    ],
    order: 13,
  },
  {
    slug: "section-37-appeals-arbitration",
    parentSlug: "arbitration-alternative-dispute-resolution",
    title: "Appeals under Section 37",
    seoTitle: "Section 37 Arbitration Appeals",
    h1: "Appeals under Section 37 of the Arbitration Act",
    shortTitle: "Section 37 appeal",
    metaDescription:
      "Only the orders Section 37 lists are appealable, and nothing else is. Which orders qualify, the period, and the limits on interference.",
    keywords: [
      "Section 37 arbitration appeal",
      "appeal against Section 34 order",
      "appealable orders arbitration",
      "arbitration appeal limitation",
    ],
    provision: "Section 37, Arbitration and Conciliation Act, 1996",
    intro:
      "Section 37 is exhaustive. An appeal lies only from the orders it lists — refusing to refer parties to arbitration, granting or refusing interim measures, and setting aside or refusing to set aside an award — and from nothing else. A great deal of time is lost appealing orders that are not appealable at all.",
    whenToAct:
      "Immediately on the order. The Arbitration Act prescribes no period, so the Limitation Act applies and the period is ordinarily ninety days for an appeal to the High Court, but the Supreme Court has repeatedly held that condonation in arbitration appeals is to be approached strictly given the Act's object of speed.",
    whatWeDo: [
      "Advise whether the order is appealable under Section 37 at all",
      "Appeals against orders setting aside, or refusing to set aside, an award under Section 34",
      "Appeals against the grant or refusal of interim measures under Sections 9 and 17",
      "Appeals against refusal to refer the parties to arbitration under Section 8",
      "Applications for stay of the award pending appeal, and for the deposit that usually accompanies it",
      "Resisting appeals, including on maintainability",
    ],
    weNeedFromYou: [
      "The impugned order and the date it was pronounced and received",
      "The award and the Section 34 petition, where the appeal arises from a challenge",
      "The arbitration agreement and the record before the court below",
      "Any stay already operating, and its terms",
      "Whether any part of the award has been satisfied",
    ],
    process: [
      {
        title: "Test maintainability first",
        detail:
          "Orders on procedure, on the tribunal's jurisdiction under Section 16(2), and refusing to condone delay in a Section 34 petition have all been held non-appealable at various points. An appeal against a non-appealable order is dismissed without reaching the merits.",
      },
      {
        title: "Frame it as a question of law",
        detail:
          "The appellate court does not re-appreciate evidence. Interference is confined to whether the court below applied the correct standard under Section 34 — patent illegality, conflict with public policy — and not to whether the award was right.",
      },
      {
        title: "Deal with the stay separately",
        detail:
          "An appeal does not stay the award. Where enforcement is proceeding, a separate application is needed and the court will ordinarily require a deposit proportionate to the award as a condition.",
      },
    ],
    forum: [
      "The court authorised by law to hear appeals from the court that passed the order",
      "The High Court, where the Section 34 petition was decided by a single judge of that court",
      "The Supreme Court under Article 136, by special leave only",
    ],
    timeline:
      "Ninety days is the ordinary period for an appeal to the High Court. Hearing commonly takes one to three years, which is why the stay application decided at admission is frequently the commercially significant part.",
    costDrivers: [
      "Whether maintainability is contested",
      "The size of the award, which drives the deposit required for a stay",
      "Whether the record below is voluminous",
      "Whether the matter proceeds further by special leave",
    ],
    faqs: [
      {
        question: "Which orders can be appealed under Section 37?",
        answer:
          "Only those the section lists: an order refusing to refer parties to arbitration under Section 8, an order granting or refusing interim measures under Section 9, an order of the tribunal granting or refusing interim measures under Section 17, an order setting aside or refusing to set aside an award under Section 34, and an order accepting a plea that the tribunal has no jurisdiction under Section 16(2) or (3). The list is exhaustive — no second appeal lies, though recourse to the Supreme Court by special leave is preserved.",
      },
      {
        question: "How long do I have to file a Section 37 appeal?",
        answer:
          "The Act is silent, so the Limitation Act supplies the period — ordinarily ninety days for an appeal to a High Court and thirty days to a district court, depending on the forum. Condonation is available in principle but the Supreme Court has said it must be approached strictly in arbitration matters, because a liberal approach defeats the Act's purpose of expedition. Filing in time is considerably safer than relying on condonation.",
      },
      {
        question: "Will the appellate court look at the merits of the award again?",
        answer:
          "No. The appellate jurisdiction under Section 37 is narrower even than the jurisdiction under Section 34, which is itself not an appeal on merits. The question is whether the court below correctly applied the limited grounds in Section 34 — patent illegality on the face of the award, conflict with the public policy of India, a party unable to present its case. Re-appreciation of evidence is outside the scope, and an appeal framed that way does not succeed.",
      },
    ],
    readAlso: [
      { label: "Setting aside an award under Section 34", href: "/practice-areas/arbitration-alternative-dispute-resolution/section-34-setting-aside-award" },
      { label: "Enforcing an arbitral award", href: "/guides/enforcing-arbitral-award-india" },
    ],
    order: 14,
  },
  {
    slug: "financial-creditor-petition-section-7",
    parentSlug: "insolvency-bankruptcy",
    title: "Financial Creditor Petitions under Section 7",
    seoTitle: "Section 7 Financial Creditor",
    h1: "Financial Creditor Petitions under Section 7",
    shortTitle: "Section 7 petition",
    metaDescription:
      "A financial creditor needs only default, not a dispute-free debt. Why Section 7 is admitted where Section 9 is not, and what defeats it.",
    keywords: [
      "Section 7 IBC petition",
      "financial creditor insolvency",
      "default NCLT admission",
      "financial debt definition IBC",
    ],
    provision: "Sections 5(7), 5(8) and 7, Insolvency and Bankruptcy Code, 2016",
    intro:
      "A financial creditor is in a materially stronger position than an operational creditor. Section 7 requires proof of a financial debt and of default, and that is all — there is no demand notice, no ten-day wait, and no defence of pre-existing dispute. That asymmetry is deliberate, and it is why the great majority of admitted petitions are brought under Section 7.",
    whenToAct:
      "Once default has occurred and the threshold is crossed. Limitation runs from the date of default under Article 137, and an acknowledgement of debt in a balance sheet or a one-time settlement proposal restarts it — a point that decides a large number of these petitions.",
    whatWeDo: [
      "Advise whether the debt is a financial debt within Section 5(8), which excludes a great many commercial advances",
      "File and argue the Section 7 petition, with the record of default from an information utility or other evidence",
      "Defend corporate debtors, principally on limitation, on the character of the debt and on the fact of default",
      "Represent financial creditors on the committee of creditors once the process begins",
      "Advise on homebuyer petitions and the threshold that applies to allottees",
      "Settlement and withdrawal under Section 12A",
    ],
    weNeedFromYou: [
      "The loan or facility agreement, and the security documents",
      "The statement of account showing disbursement and default",
      "Any acknowledgement of the debt — balance sheet entry, settlement proposal, confirmation of accounts",
      "The record of default, where an information utility has been used",
      "Details of any parallel SARFAESI or DRT proceeding",
    ],
    process: [
      {
        title: "Establish that the debt is financial",
        detail:
          "Section 5(8) requires a disbursement against the consideration for the time value of money. A trade advance, a security deposit or an inter-corporate transfer without interest frequently fails that test, and the petition is then not maintainable under Section 7 at all.",
      },
      {
        title: "Prove default, not dispute",
        detail:
          "The Adjudicating Authority asks only whether a default has occurred and whether the application is complete. The corporate debtor's grievances about the underlying transaction are, unlike in a Section 9 petition, largely irrelevant.",
      },
      {
        title: "Meet limitation head on",
        detail:
          "Article 137 gives three years from default. Because most of these debts are old, the petition usually stands or falls on whether an acknowledgement within the period restarted it — and a balance sheet entry is capable of doing so.",
      },
    ],
    forum: [
      "National Company Law Tribunal, bench having jurisdiction over the registered office",
      "National Company Law Appellate Tribunal on appeal",
      "The Supreme Court under Section 62, on a question of law",
    ],
    timeline:
      "Admission commonly takes a few months. The resolution process runs to a statutory outer limit of three hundred and thirty days including litigation, though in practice it frequently exceeds it.",
    costDrivers: [
      "Whether the character of the debt is contested",
      "Whether limitation is in issue and how much documentary history must be assembled",
      "Whether the creditor will sit on, or chair, the committee of creditors",
      "Whether the matter proceeds to the Appellate Tribunal",
    ],
    faqs: [
      {
        question: "Why is a Section 7 petition easier to get admitted than a Section 9 petition?",
        answer:
          "Because the defence of pre-existing dispute is not available. An operational creditor's petition under Section 9 fails if the corporate debtor shows a plausible dispute raised before the demand notice. A financial creditor under Section 7 need prove only a financial debt and a default — the Supreme Court has held that once those are established the Authority has little discretion to refuse admission. There is also no demand notice requirement and no ten-day waiting period.",
      },
      {
        question: "Is every loan a financial debt?",
        answer:
          "No, and this is the commonest reason a Section 7 petition fails. Section 5(8) requires a disbursement against the consideration for the time value of money — in substance, lending for a return. Interest-free inter-corporate deposits, trade advances, security deposits and amounts paid under a commercial contract have all been held not to qualify in various circumstances. Where the debt is not financial, the creditor must proceed under Section 9 instead and take on the dispute defence.",
      },
      {
        question: "Our loan defaulted in 2019. Is it time-barred?",
        answer:
          "Possibly not. Limitation runs three years from default under Article 137, but Section 18 of the Limitation Act applies, and the Supreme Court has held that an entry in the corporate debtor's audited balance sheet acknowledging the liability restarts the period. A one-time settlement proposal, a confirmation of accounts or part payment can do the same. The documentary history is therefore usually more important to the petition than the default date itself.",
      },
    ],
    readAlso: [
      { label: "Operational creditor petition", href: "/practice-areas/insolvency-bankruptcy/operational-creditor-petition" },
      { label: "The CIRP process", href: "/practice-areas/insolvency-bankruptcy/cirp-process-representation" },
    ],
    order: 15,
  },
  {
    slug: "posh-inquiry-and-representation",
    parentSlug: "labour-employment",
    title: "POSH Inquiries and Representation",
    seoTitle: "POSH Inquiry Representation",
    h1: "POSH Complaints, Inquiries and Representation",
    shortTitle: "POSH inquiry",
    metaDescription:
      "Ninety days to complete the inquiry, ten to submit the report. Constituting an ICC, conducting an inquiry, and appearing for either party.",
    keywords: [
      "POSH inquiry lawyer",
      "internal complaints committee inquiry",
      "POSH Act 2013 compliance",
      "sexual harassment inquiry India",
    ],
    provision:
      "Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013",
    intro:
      "A POSH inquiry is a quasi-judicial proceeding with statutory timelines, and most of the orders setting one aside do so on procedure rather than on findings — an improperly constituted committee, no external member, no opportunity to cross-examine, or a report that does not address the evidence. Getting the process right is what makes the outcome defensible.",
    whenToAct:
      "On receipt of the complaint. The inquiry must be completed within ninety days and the report submitted within ten days of completion, and the employer must act on the recommendation within sixty days. These are statutory periods, not targets.",
    whatWeDo: [
      "Constituting the Internal Committee, including the mandatory external member",
      "Advising the committee on procedure, evidence and the drafting of the report",
      "Representing the complainant or the respondent through the inquiry",
      "Conducting external inquiries where the committee cannot act impartially",
      "Advising on interim relief during the inquiry under Section 12",
      "Appeals under Section 18, and writ proceedings where the inquiry was vitiated",
    ],
    weNeedFromYou: [
      "The complaint and any documents filed with it",
      "The constitution of the Internal Committee and the members' particulars",
      "The employment records of both parties and the reporting structure",
      "Any prior complaint, warning or inquiry involving either party",
      "The organisation's POSH policy and evidence that it was published",
    ],
    process: [
      {
        title: "Check the committee before the complaint",
        detail:
          "The Internal Committee must be headed by a senior woman, must include at least half women, and must include one external member from an NGO or a person familiar with the issues. A committee without the external member is not validly constituted, and its report is liable to be set aside on that ground alone.",
      },
      {
        title: "Run a real inquiry",
        detail:
          "Both parties must receive the material against them and have the opportunity to respond and to put questions. Legal practitioners may not represent parties before the committee, but advising behind the scenes on the submissions and the evidence is permitted and is where most of the value lies.",
      },
      {
        title: "Write a report that can survive review",
        detail:
          "The report must set out the findings on each allegation and the reasons. A conclusory report is the second most common ground on which an inquiry is quashed, after defective constitution.",
      },
    ],
    forum: [
      "The Internal Committee constituted by the employer",
      "The Local Committee, where the employer has fewer than ten workers or the complaint is against the employer",
      "The appellate forum under Section 18, and the High Court on writ",
    ],
    timeline:
      "Ninety days to complete the inquiry, ten days to submit the report, sixty days for the employer to act. An appeal under Section 18 lies within ninety days of the recommendation.",
    costDrivers: [
      "Whether the inquiry is conducted internally with advice, or externally",
      "The number of witnesses and the volume of electronic evidence",
      "Whether the committee's constitution is challenged",
      "Whether the matter proceeds to appeal or writ",
    ],
    faqs: [
      {
        question: "Can a lawyer represent a party in a POSH inquiry?",
        answer:
          "Not before the committee. Rule 7(6) of the POSH Rules expressly bars legal practitioners from representing any party in the proceedings. What is permitted, and what is usually more useful, is advising outside the room — on the written submissions, on what evidence to produce, on the questions to put, and on whether the committee's procedure is itself open to challenge.",
      },
      {
        question: "What happens if the Internal Committee was not properly constituted?",
        answer:
          "The inquiry is liable to be set aside. The Act requires a presiding officer who is a senior woman employee, not less than half the members to be women, and at least one member from an NGO or otherwise familiar with the issues. The external member is the requirement most often overlooked, and courts have quashed reports on that basis without examining the findings at all — which means the complaint has to be inquired into again from the beginning.",
      },
      {
        question: "The respondent has resigned. Does the inquiry stop?",
        answer:
          "No. The committee may complete the inquiry and make its recommendation, and the employer remains obliged to act on it to the extent it can. Resignation also does not prevent the complainant from pursuing criminal proceedings, which run independently of the POSH process. Closing the file on a resignation is a common error and leaves the employer exposed if the complainant later challenges it.",
      },
    ],
    readAlso: [
      { label: "POSH complaints and industrial disputes", href: "/services/labour-court-employment-disputes/posh-complaints-industrial-disputes" },
      { label: "Employment contract drafting and review", href: "/services/labour-court-employment-disputes/employment-contract-drafting-review" },
    ],
    order: 16,
  },
  {
    slug: "trademark-opposition-and-rectification",
    parentSlug: "intellectual-property-rights",
    title: "Trademark Opposition and Rectification",
    seoTitle: "Trademark Opposition Lawyers",
    h1: "Trademark Opposition and Rectification",
    shortTitle: "TM opposition",
    metaDescription:
      "Four months to oppose after advertisement, and the period is not extendable. Opposition, counter-statement, evidence and rectification.",
    keywords: [
      "trademark opposition India",
      "TM rectification petition",
      "notice of opposition Form TM-O",
      "trademark objection reply",
    ],
    provision: "Sections 21, 47 and 57, Trade Marks Act, 1999",
    intro:
      "Opposition is the cheapest point at which a conflicting mark can be stopped, and the window is short and absolute. Four months from the date the mark is advertised in the Trade Marks Journal, with no extension available — after that the only route is rectification, which is slower and harder.",
    whenToAct:
      "Within four months of advertisement. Watch services matter here: by the time a business notices a competing mark in the market, the opposition window has usually closed and the remedy has become rectification or a passing-off action instead.",
    whatWeDo: [
      "Notice of opposition in Form TM-O, and counter-statements where you are the applicant",
      "Evidence in support of opposition and in support of the application, by affidavit",
      "Rectification and cancellation petitions under Sections 47 and 57",
      "Replies to examination reports and objections under Sections 9 and 11",
      "Passing-off and infringement proceedings where a mark is already in use",
      "Hearings before the Registrar and appeals to the High Court",
    ],
    weNeedFromYou: [
      "Evidence of first use — invoices, advertising, packaging, dated and continuous",
      "Your registration or application particulars and the class",
      "The Journal citation of the mark opposed, and its application details",
      "Any cease and desist correspondence already exchanged",
      "Turnover and advertising spend attributable to the mark",
    ],
    process: [
      {
        title: "Diarise the advertisement date",
        detail:
          "The four months run from advertisement in the Journal, not from when you learned of the mark. The period is not extendable, and an opposition filed late is not taken on file at all.",
      },
      {
        title: "Serve the counter-statement in time",
        detail:
          "An applicant who fails to file the counter-statement within two months of receiving the opposition is deemed to have abandoned the application. A very large number of applications are lost this way rather than on merits.",
      },
      {
        title: "Prove use, not intention",
        detail:
          "Opposition and rectification both turn on evidence of actual, continuous use. Dated invoices and advertising matter more than declarations, and a gap of five years without use exposes a registration to removal under Section 47.",
      },
    ],
    forum: [
      "The Registrar of Trade Marks, at the appropriate office",
      "The High Court, on appeal, following the abolition of the Appellate Board",
      "The commercial court, for infringement and passing-off",
    ],
    timeline:
      "Four months to oppose. Two months for the counter-statement. Evidence stages run a further several months each, and a contested opposition commonly takes two to four years to a hearing.",
    costDrivers: [
      "Whether the matter is contested through all evidence stages or settles",
      "The volume of use evidence to be compiled and affirmed",
      "Whether parallel infringement or passing-off proceedings are brought",
      "Whether the decision is appealed to the High Court",
    ],
    faqs: [
      {
        question: "How long do I have to oppose a trademark?",
        answer:
          "Four months from the date the mark is advertised in the Trade Marks Journal. The period is fixed by Section 21 and is not extendable — unlike most timelines in Indian trade mark practice, this one admits of no condonation. Once it passes, the mark proceeds to registration and the only routes left are rectification under Sections 47 or 57, or an action for passing off if you have prior use.",
      },
      {
        question: "What is the difference between opposition and rectification?",
        answer:
          "Opposition happens before registration and stops the mark proceeding. Rectification happens after registration and asks for an existing entry to be removed or varied — either because the registration was wrongly made, or because the mark has not been used for a continuous period of five years and three months. Opposition is faster, cheaper and does not require you to displace a registered proprietor, which is why the four-month window is worth monitoring for.",
      },
      {
        question: "The applicant has not filed a counter-statement. What happens?",
        answer:
          "The application is deemed abandoned. Section 21(2) requires the applicant to send a counter-statement within two months of receiving the notice of opposition, and failure to do so results in abandonment without any consideration of the merits. From the opponent's side this is the cleanest possible outcome, and from the applicant's it is an entirely avoidable loss — the deadline is the single most important date in the proceeding.",
      },
    ],
    readAlso: [
      { label: "Intellectual property rights", href: "/practice-areas/intellectual-property-rights" },
      { label: "Legal notice for breach of contract", href: "/services/legal-notice-drafting-reply/legal-notice-breach-of-contract" },
    ],
    order: 17,
  },
  {
    slug: "restoration-of-struck-off-company",
    parentSlug: "corporate-commercial",
    title: "Restoration of a Struck Off Company",
    seoTitle: "Restore Struck Off Company NCLT",
    h1: "Restoring a Struck Off Company under Section 252",
    shortTitle: "Restoration",
    metaDescription:
      "Three years to appeal a strike off to the NCLT, and the directors stay liable meanwhile. What the Tribunal requires, and what it costs.",
    keywords: [
      "restoration of struck off company",
      "Section 252 NCLT appeal",
      "revival of company name",
      "STK-7 strike off restoration",
    ],
    provision: "Section 252, Companies Act, 2013",
    intro:
      "A company struck off under Section 248 is dissolved, its bank accounts become inoperable and its directors face disqualification — but the name can be restored by the National Company Law Tribunal within three years. The application succeeds where the company can show it was in fact carrying on business, or that restoration is otherwise just.",
    whenToAct:
      "Within three years of the order of strike off. Where the Registrar itself seeks restoration the period is twenty years, but for the company, a member or a creditor it is three, and the period runs from publication of the notice in the Official Gazette.",
    whatWeDo: [
      "Appeals to the NCLT under Section 252(1) and applications under Section 252(3)",
      "Assembling the evidence of actual operation that the Tribunal requires",
      "Bringing the pending AOC-4 and MGT-7 filings up to date as the order will direct",
      "Advising directors on disqualification under Section 164(2) and its removal",
      "Replying to an STK-1 notice before strike off, which avoids all of this",
      "Restoration where the objective is to realise or transfer an asset held by the company",
    ],
    weNeedFromYou: [
      "The STK-7 order and the Gazette notification",
      "Audited financial statements for the years of the alleged non-operation",
      "Bank statements showing operational transactions through the period",
      "GST and income tax returns filed, and the assessment history",
      "The company's master data and the list of pending filings",
      "Board resolution authorising the appeal",
    ],
    process: [
      {
        title: "Establish that the company was operating",
        detail:
          "The Tribunal is looking for evidence of real activity during the period the Registrar treated as dormant — bank transactions, GST returns, invoices, employees. A company that genuinely was not trading must instead show that restoration is just, which is a harder case usually resting on an asset or a pending proceeding.",
      },
      {
        title: "Expect to be put on terms",
        detail:
          "Restoration is almost always conditional on filing all outstanding returns with late fees, and frequently on costs payable to the Registrar. Budget for the filings, not only the petition.",
      },
      {
        title: "Deal with the disqualification separately",
        detail:
          "Restoration of the company does not automatically undo a director's disqualification under Section 164(2), which bars them from every other board for five years. That ordinarily requires its own relief, and it is frequently the more commercially significant problem.",
      },
    ],
    forum: [
      "National Company Law Tribunal, bench having jurisdiction over the registered office",
      "National Company Law Appellate Tribunal on appeal",
      "The Registrar of Companies, as respondent",
    ],
    timeline:
      "Three years to apply. A restoration petition commonly takes six to eighteen months, after which the outstanding filings must be completed before the name is effectively restored on the register.",
    costDrivers: [
      "The number of years of pending filings and the late fees that attach to them",
      "Whether the Registrar opposes the petition",
      "Whether director disqualification must be separately addressed",
      "Whether an asset or a limitation period makes the restoration urgent",
    ],
    faqs: [
      {
        question: "How long do I have to restore a struck off company?",
        answer:
          "Three years from the date of the order of strike off, under Section 252(1), where the appeal is by the company, a member, a creditor or a workman. The Registrar itself may apply for up to twenty years under Section 252(3). The three-year period runs from publication, so the Gazette date matters rather than the date the company noticed.",
      },
      {
        question: "Does restoration remove the directors' disqualification?",
        answer:
          "Not automatically. Disqualification under Section 164(2) attaches to a director of a company that failed to file financial statements or annual returns for three continuous financial years, and it bars them from every other board for five years. Restoring the company addresses the company; the disqualification ordinarily requires its own application and is frequently the larger problem, because it affects the director's other businesses.",
      },
      {
        question: "The company really had stopped trading. Can we still restore it?",
        answer:
          "Sometimes, but on a different basis. Where the company was genuinely not carrying on business, the argument is not that the Registrar was wrong but that restoration is otherwise just — typically because the company holds an asset that cannot otherwise be dealt with, or because proceedings are pending by or against it. Tribunals have allowed restoration on that footing, but the case must be made on the specific purpose rather than on a general wish to revive the name.",
      },
    ],
    readAlso: [
      { label: "Form STK-1 strike off notice", href: "/services/company-registration-roc-compliance/stk-1-strike-off-notice" },
      { label: "Company registration and ROC compliance", href: "/services/company-registration-roc-compliance" },
    ],
    order: 18,
  },
];

export const getPracticeSupport = (): PracticeSupport[] =>
  [...practiceSupport].sort((a, b) => a.order - b.order);

export const getSupportBySlug = (
  parentSlug: string,
  slug: string
): PracticeSupport | undefined =>
  practiceSupport.find((s) => s.parentSlug === parentSlug && s.slug === slug);

export const getSupportFor = (parentSlug: string): PracticeSupport[] =>
  getPracticeSupport().filter((s) => s.parentSlug === parentSlug);

export const getAllSupportPairs = (): { slug: string; topic: string }[] =>
  practiceSupport.map((s) => ({ slug: s.parentSlug, topic: s.slug }));

export const getRelatedSupport = (
  parentSlug: string,
  slug: string,
  limit = 3
): PracticeSupport[] =>
  getSupportFor(parentSlug)
    .filter((s) => s.slug !== slug)
    .slice(0, limit);
