import type { QA } from "@/components/FaqSection";

/**
 * Hub-page FAQs — W6-04.
 *
 * The audit found 10 indexable pages with no FAQPage at all, every one of them
 * a hub. A hub is where someone lands before they know which page they need,
 * so the questions worth answering here are the orientation ones: which of
 * these applies to me, can I do it myself, what will it cost, is it current.
 *
 * Two hubs are deliberately absent from this file. `/insights` is a reverse
 * chronological article index and `/guides` largely likewise — the honest
 * question a reader has there is answered by the list itself, and inventing
 * "what is a guide?" to satisfy a coverage metric would be padding. The three
 * legal pages (privacy, terms, disclaimer) are boilerplate nobody arrives at
 * with a question. Leaving those without an FAQPage is the correct outcome,
 * not an outstanding gap.
 */

export const servicesHubFaqs: QA[] = [
  {
    question: "Which of these services applies to the notice I have received?",
    answer:
      "Look at the issuing authority and the form number. A notice from the GST department carries a form number such as DRC-01, ASMT-10 or REG-17; an income tax notice cites a section such as 143(2), 148 or 148A(b); a Registrar of Companies notice will say STK-1 or cite Section 454; a bank's return memo on a cheque starts the Section 138 clock. If the form number on your document appears on our notice decoder, that page will name the service, the deadline and what a reply involves.",
  },
  {
    question: "How quickly can you act on a notice with a deadline already running?",
    answer:
      "Send a photograph of the first page by WhatsApp and we will confirm the same day which authority has jurisdiction and what the actual deadline is. Whether the reply itself can be prepared in time depends on how much of the period remains and how many documents have to be assembled — a scrutiny notice needing a three-year reconciliation is not the same as a defective return notice needing a corrected filing.",
  },
  {
    question: "Can I reply to a notice myself without instructing a lawyer?",
    answer:
      "Legally, yes, in nearly every case — a taxpayer or a company may file its own reply, and for a straightforward defect or a small intimation that is often the sensible course. The reason to instruct someone is where the characterisation is in issue rather than the arithmetic: whether a GST demand falls under Section 73 or Section 74 changes the penalty from ten per cent to the full tax, and an admission made in a self-drafted reply is difficult to withdraw later.",
  },
  {
    question: "Do you act in cities where you do not have an office?",
    answer:
      "Yes. Portal-based proceedings — GST, income tax, ROC — run electronically and the location of the client makes no difference. The firm holds premises in eight cities and acts regularly in a further eleven without premises, including Ghaziabad, Faridabad, Greater Noida, Sonipat, Meerut, Agra, Kanpur and Varanasi. Where a matter needs someone physically present, we say which office will attend before you instruct.",
  },
  {
    question: "What determines the fee for a notice reply?",
    answer:
      "The volume of records that have to be reconciled, whether a personal hearing is involved, and whether the matter is likely to continue into appeal. A single intimation answered on the portal sits at one end; a Section 74 show cause notice spanning several years with a hearing sits at the other. We quote on the specific notice once we have seen it rather than publishing a rate card that would be wrong for most matters.",
  },
];

export const formatsHubFaqs: QA[] = [
  {
    question: "Can I use one of these formats to send a notice myself?",
    answer:
      "Yes. There is no requirement in Indian law that a legal notice, a reply to a show cause notice or a demand notice be drafted or signed by an advocate. A notice sent by a party in its own name is perfectly valid. The formats here are written to be used that way, which is why each sets out the facts that must appear rather than only the wording.",
  },
  {
    question: "Is a reply drafted from a template as good as one drafted for the matter?",
    answer:
      "For a procedural reply it is usually sufficient — correcting a defective return, confirming a fact, seeking an extension. Where the notice alleges something, a template is a starting structure rather than an answer, because the part that decides the outcome is the engagement with the specific allegation and the documents annexed to support it. A template cannot know which of the department's figures is wrong.",
  },
  {
    question: "Does a Section 138 demand notice have to follow a particular form?",
    answer:
      "The Negotiable Instruments Act prescribes no form, but it does prescribe content and timing, and both are strict. The notice must demand payment of the cheque amount, must be sent within thirty days of receiving the bank's return memo, and the complaint may only be filed after fifteen days from its receipt have passed. A notice that demands interest or costs alongside the cheque amount, or that is sent a day late, is the most common way a good claim is lost.",
  },
  {
    question: "Should the reply be sent on letterhead or through a lawyer?",
    answer:
      "Either is valid. Sending through an advocate signals that the matter is being taken seriously and keeps the drafting consistent if the dispute continues, but it is a tactical choice rather than a legal requirement. What matters far more is that the reply goes to the correct authority, within the period, with proof of dispatch retained.",
  },
];

export const glossaryHubFaqs: QA[] = [
  {
    question: "What is the difference between the seat and the venue of an arbitration?",
    answer:
      "The seat is the legal home of the arbitration and fixes which court supervises it — Section 9 interim relief, Section 11 appointments, Section 34 challenges. The venue is merely where hearings physically take place and carries no such consequence. A Delhi-seated arbitration can hold its hearings in Mumbai without changing which High Court supervises it, which is why clauses naming only a venue cause so much argument later.",
  },
  {
    question: "What is the difference between a show cause notice and a demand notice?",
    answer:
      "A show cause notice asks why something should not be done — tax levied, a licence cancelled, a penalty imposed — and the proceeding is still open at that point. A demand notice states that the liability has been determined and requires payment. The distinction matters because a show cause notice is the stage at which the case can still be met on its merits, whereas a demand notice generally leaves only payment or appeal.",
  },
  {
    question: "What does 'officer in default' mean under the Companies Act?",
    answer:
      "It is the defined class of people on whom a penalty can be imposed alongside the company, and under Section 2(60) it is narrower than the full board. It covers whole-time directors, key managerial personnel, and those directors who were aware of the contravention through board proceedings or did not object to it. An independent or nominee director who was neither aware nor involved is frequently named in a notice without that basis.",
  },
  {
    question: "Why does this glossary define terms rather than just link to the statute?",
    answer:
      "Because the statutory definition is often not the thing in dispute. Terms such as seat, venue, officer in default, suppression and proper officer carry meanings built by judicial decision on top of the bare definition, and that accumulated meaning is what decides matters. Each entry says what the term does in practice and which provision it comes from.",
  },
];

export const teamHubFaqs: QA[] = [
  {
    question: "Are the advocates enrolled with a Bar Council?",
    answer:
      "Yes. Every advocate at the firm is enrolled with a State Bar Council as the Advocates Act, 1961 requires, which is a precondition of appearing before any court or tribunal in India. Enrolment can be verified with the relevant State Bar Council, and we provide the enrolment particulars on request.",
  },
  {
    question: "Who will actually handle my matter?",
    answer:
      "It depends on the forum and the subject. A DIAC reference or a Section 34 challenge in the Delhi High Court is led by the arbitration team; a GST or income tax notice reply is handled by the tax practice; a labour matter by the employment team. We tell you who is leading before you instruct, and the advocate who takes your first call is not necessarily the one who will appear.",
  },
  {
    question: "Can I instruct a particular advocate by name?",
    answer:
      "Yes, subject to availability and to the matter falling within their practice. Each profile sets out the courts and tribunals that advocate appears before and the areas they practise in, which is the honest basis on which to choose. Where a request would place a matter with someone who does not ordinarily appear in that forum, we will say so rather than accept it.",
  },
];

export const toolsHubFaqs: QA[] = [
  {
    question: "Are these tools free, and do I have to sign up?",
    answer:
      "Both are free and neither asks for a name, an email address or a phone number. There is nothing to create an account for.",
  },
  {
    question: "Is anything I type into them sent to the firm?",
    answer:
      "No. Both tools run entirely in your browser — the notice type you pick and the date you enter are never transmitted anywhere, are not stored, and are not visible to anyone at this firm. That also means nobody here knows you have used them until you make contact yourself.",
  },
  {
    question: "Can I rely on the date the calculator gives me?",
    answer:
      "Treat it as the date to work back from, not as a substitute for reading your notice. Where a period is fixed by statute the calculation is straightforward. Where the officer sets the period — a Section 454 adjudication notice, a municipal show cause notice — the tool computes the earliest date the notice could lawfully require and says so, because being early is recoverable and being late is not. Public holidays are never applied.",
  },
  {
    question: "My notice is not in the list. What does that mean?",
    answer:
      "Only that we have not written a page for it yet — not that it is unimportant or that no deadline is running. The tools cover the notices that arrive most often. If yours is not among them, send a photograph of the first page and we will tell you what it is and how long you have.",
  },
];
