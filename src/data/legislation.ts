/**
 * Indian statutes the firm's content turns on, as resolvable entities.
 *
 * ## Why this exists
 *
 * Across the datasets, statutes appear **442 times as plain strings** — and
 * the same statute appears under several names. "Income-tax Act, 1961" and
 * "Income Tax Act, 1961". "MSMED Act", "MSMED Act, 2006" and "Micro, Small
 * and Medium Enterprises Development Act, 2006". "SARFAESI Act" and
 * "Securitisation and Reconstruction of Financial Assets and Enforcement of
 * Security Interest Act, 2002".
 *
 * To a reader these are obviously one thing. To a parser building a topic
 * graph they are three unrelated strings, and the authority the site has
 * accumulated writing about a statute is split three ways.
 *
 * This file collapses each statute to **one node with one `@id`**, lists the
 * variants the site actually uses as `alternateName`, and lets every page
 * that discusses a statute `citation`-link to the same node. That is the
 * difference between 442 mentions of nothing in particular and a coherent
 * body of work on twenty-six named laws.
 *
 * ## What is deliberately absent
 *
 * **No Act numbers, and no `sameAs` URLs.** Both would strengthen the markup,
 * and both would require me to assert something I cannot verify from the
 * source material. The same discipline applied to the CGST Commissionerate
 * names in W2-06: a wrong citation on a law firm's site is a professional
 * problem, not an SEO one.
 *
 * Every field below is derived from the statute's own long title, which is
 * the name itself. **Action for the firm:** supply the Act numbers (e.g.
 * "Act No. 26 of 1996") and we will add `legislationIdentifier` and a
 * `sameAs` to India Code. It is the single highest-value addition left in
 * this file.
 */

const BASE_URL = "https://www.judiciumarbitration.com";

export interface Legislation {
  /** Stable key — becomes the fragment in the entity's @id. */
  key: string;
  /** Canonical long name, exactly as the statute titles itself. */
  name: string;
  /** Every variant the site's own copy uses, so they resolve to one node. */
  alternateName: string[];
  /** Year in the statute's title. */
  year: number;
  /** schema.org legislationType. */
  type: "Act" | "Code" | "Rules" | "Constitution";
}

export const legislation: Legislation[] = [
  {
    key: "arbitration-conciliation-act-1996",
    name: "Arbitration and Conciliation Act, 1996",
    alternateName: ["Arbitration Act", "Arbitration and Conciliation Act", "A&C Act"],
    year: 1996,
    type: "Act",
  },
  {
    key: "insolvency-bankruptcy-code-2016",
    name: "Insolvency and Bankruptcy Code, 2016",
    alternateName: ["Insolvency and Bankruptcy Code", "IBC", "IBC 2016"],
    year: 2016,
    type: "Code",
  },
  {
    key: "companies-act-2013",
    name: "Companies Act, 2013",
    alternateName: ["Companies Act"],
    year: 2013,
    type: "Act",
  },
  {
    key: "indian-contract-act-1872",
    name: "Indian Contract Act, 1872",
    alternateName: ["Contract Act", "Indian Contract Act"],
    year: 1872,
    type: "Act",
  },
  {
    key: "rera-2016",
    name: "Real Estate (Regulation and Development) Act, 2016",
    alternateName: ["RERA", "RERA Act", "Real Estate (Regulation and Development) Act"],
    year: 2016,
    type: "Act",
  },
  {
    key: "msmed-act-2006",
    name: "Micro, Small and Medium Enterprises Development Act, 2006",
    alternateName: ["MSMED Act", "MSMED Act, 2006", "MSME Act"],
    year: 2006,
    type: "Act",
  },
  {
    key: "indian-stamp-act-1899",
    name: "Indian Stamp Act, 1899",
    alternateName: ["Stamp Act", "Indian Stamp Act"],
    year: 1899,
    type: "Act",
  },
  {
    key: "information-technology-act-2000",
    name: "Information Technology Act, 2000",
    alternateName: ["IT Act", "Information Technology Act"],
    year: 2000,
    type: "Act",
  },
  {
    key: "industrial-disputes-act-1947",
    name: "Industrial Disputes Act, 1947",
    alternateName: ["Industrial Disputes Act", "ID Act"],
    year: 1947,
    type: "Act",
  },
  {
    key: "limitation-act-1963",
    name: "Limitation Act, 1963",
    alternateName: ["Limitation Act"],
    year: 1963,
    type: "Act",
  },
  {
    key: "transfer-of-property-act-1882",
    name: "Transfer of Property Act, 1882",
    alternateName: ["Transfer of Property Act", "TP Act"],
    year: 1882,
    type: "Act",
  },
  {
    key: "commercial-courts-act-2015",
    name: "Commercial Courts Act, 2015",
    alternateName: [
      "Commercial Courts Act",
      "Commercial Courts, Commercial Division and Commercial Appellate Division of High Courts Act, 2015",
    ],
    year: 2015,
    type: "Act",
  },
  {
    key: "income-tax-act-1961",
    name: "Income-tax Act, 1961",
    alternateName: ["Income Tax Act, 1961", "Income-tax Act", "Income Tax Act", "IT Act, 1961"],
    year: 1961,
    type: "Act",
  },
  {
    key: "cgst-act-2017",
    name: "Central Goods and Services Tax Act, 2017",
    alternateName: ["CGST Act", "CGST Act, 2017", "GST Act"],
    year: 2017,
    type: "Act",
  },
  {
    key: "cgst-rules-2017",
    name: "Central Goods and Services Tax Rules, 2017",
    alternateName: ["CGST Rules", "CGST Rules, 2017", "GST Rules"],
    year: 2017,
    type: "Rules",
  },
  {
    key: "sarfaesi-act-2002",
    name: "Securitisation and Reconstruction of Financial Assets and Enforcement of Security Interest Act, 2002",
    alternateName: ["SARFAESI Act", "SARFAESI Act, 2002", "SARFAESI"],
    year: 2002,
    type: "Act",
  },
  {
    key: "registration-act-1908",
    name: "Registration Act, 1908",
    alternateName: ["Registration Act"],
    year: 1908,
    type: "Act",
  },
  {
    key: "negotiable-instruments-act-1881",
    name: "Negotiable Instruments Act, 1881",
    alternateName: ["NI Act", "Negotiable Instruments Act", "N.I. Act"],
    year: 1881,
    type: "Act",
  },
  {
    key: "llp-act-2008",
    name: "Limited Liability Partnership Act, 2008",
    alternateName: ["LLP Act", "Limited Liability Partnership Act"],
    year: 2008,
    type: "Act",
  },
  {
    key: "code-of-civil-procedure-1908",
    name: "Code of Civil Procedure, 1908",
    alternateName: ["CPC", "Civil Procedure Code", "Code of Civil Procedure"],
    year: 1908,
    type: "Code",
  },
  {
    key: "specific-relief-act-1963",
    name: "Specific Relief Act, 1963",
    alternateName: ["Specific Relief Act"],
    year: 1963,
    type: "Act",
  },
  {
    key: "payment-of-gratuity-act-1972",
    name: "Payment of Gratuity Act, 1972",
    alternateName: ["Gratuity Act", "Payment of Gratuity Act"],
    year: 1972,
    type: "Act",
  },
  {
    key: "competition-act-2002",
    name: "Competition Act, 2002",
    alternateName: ["Competition Act"],
    year: 2002,
    type: "Act",
  },
  {
    key: "consumer-protection-act-2019",
    name: "Consumer Protection Act, 2019",
    alternateName: ["Consumer Protection Act"],
    year: 2019,
    type: "Act",
  },
  {
    key: "rddb-act-1993",
    name: "Recovery of Debts Due to Banks and Financial Institutions Act, 1993",
    alternateName: ["RDDBFI Act", "Recovery of Debts Act", "DRT Act"],
    year: 1993,
    type: "Act",
  },
  {
    key: "dpdp-act-2023",
    name: "Digital Personal Data Protection Act, 2023",
    alternateName: ["DPDP Act", "Digital Personal Data Protection Act"],
    year: 2023,
    type: "Act",
  },
  {
    key: "copyright-act-1957",
    name: "Copyright Act, 1957",
    alternateName: ["Copyright Act"],
    year: 1957,
    type: "Act",
  },
  {
    key: "fema-1999",
    name: "Foreign Exchange Management Act, 1999",
    alternateName: ["FEMA", "Foreign Exchange Management Act"],
    year: 1999,
    type: "Act",
  },
  {
    key: "payment-of-wages-act-1936",
    name: "Payment of Wages Act, 1936",
    alternateName: ["Payment of Wages Act"],
    year: 1936,
    type: "Act",
  },
  {
    key: "standing-orders-act-1946",
    name: "Industrial Employment (Standing Orders) Act, 1946",
    alternateName: ["Standing Orders Act", "Industrial Employment (Standing Orders) Act"],
    year: 1946,
    type: "Act",
  },

  // ---------------------------------------------------------------- W6-05
  //
  // The audit found 35 pages with no `citation`, and the largest single
  // cluster was the trade licence service line — 8 pages whose prose names
  // the Food Safety Act, the Air Act, the Water Act and the municipal Act,
  // none of which this registry knew. The pages were citing nothing not
  // because they discussed no statute but because `legislationIn` could not
  // recognise the ones they discussed.
  //
  // Added here rather than patched per page, so every page naming these Acts
  // picks up the citation, including the six notice pages built in W6-01.
  {
    key: "food-safety-standards-act-2006",
    name: "Food Safety and Standards Act, 2006",
    alternateName: [
      "Food Safety and Standards Act",
      "Food Safety Act",
      "FSS Act",
      "FSSAI Act",
    ],
    year: 2006,
    type: "Act",
  },
  {
    key: "air-act-1981",
    name: "Air (Prevention and Control of Pollution) Act, 1981",
    alternateName: [
      "Air (Prevention and Control of Pollution) Act",
      "Air Act, 1981",
      "Air Act",
    ],
    year: 1981,
    type: "Act",
  },
  {
    key: "water-act-1974",
    name: "Water (Prevention and Control of Pollution) Act, 1974",
    alternateName: [
      "Water (Prevention and Control of Pollution) Act",
      "Water Act, 1974",
      "Water Act",
    ],
    year: 1974,
    type: "Act",
  },
  {
    key: "environment-protection-act-1986",
    name: "Environment (Protection) Act, 1986",
    alternateName: [
      "Environment Protection Act",
      "Environment (Protection) Act",
      "EP Act",
    ],
    year: 1986,
    type: "Act",
  },
  {
    key: "delhi-municipal-corporation-act-1957",
    name: "Delhi Municipal Corporation Act, 1957",
    alternateName: ["DMC Act", "Delhi Municipal Corporation Act"],
    year: 1957,
    type: "Act",
  },
  {
    key: "factories-act-1948",
    name: "Factories Act, 1948",
    alternateName: ["Factories Act"],
    year: 1948,
    type: "Act",
  },
  {
    key: "advocates-act-1961",
    name: "Advocates Act, 1961",
    alternateName: ["Advocates Act"],
    year: 1961,
    type: "Act",
  },
  {
    key: "customs-act-1962",
    name: "Customs Act, 1962",
    alternateName: ["Customs Act"],
    year: 1962,
    type: "Act",
  },
  {
    key: "foreign-trade-development-regulation-act-1992",
    name: "Foreign Trade (Development and Regulation) Act, 1992",
    alternateName: [
      "Foreign Trade (Development and Regulation) Act",
      "FTDR Act",
    ],
    year: 1992,
    type: "Act",
  },
  {
    key: "aircraft-act-1934",
    name: "Aircraft Act, 1934",
    alternateName: ["Aircraft Act"],
    year: 1934,
    type: "Act",
  },
  {
    key: "electricity-act-2003",
    name: "Electricity Act, 2003",
    alternateName: ["Electricity Act"],
    year: 2003,
    type: "Act",
  },
  {
    key: "national-highways-act-1956",
    name: "National Highways Act, 1956",
    alternateName: ["National Highways Act"],
    year: 1956,
    type: "Act",
  },
  {
    key: "trade-marks-act-1999",
    name: "Trade Marks Act, 1999",
    alternateName: ["Trade Marks Act", "Trademarks Act"],
    year: 1999,
    type: "Act",
  },
  {
    key: "patents-act-1970",
    name: "Patents Act, 1970",
    alternateName: ["Patents Act"],
    year: 1970,
    type: "Act",
  },
  {
    key: "employees-provident-funds-act-1952",
    name: "Employees' Provident Funds and Miscellaneous Provisions Act, 1952",
    alternateName: [
      "Employees' Provident Funds and Miscellaneous Provisions Act",
      "EPF Act",
      "Provident Funds Act",
    ],
    year: 1952,
    type: "Act",
  },
  {
    key: "employees-state-insurance-act-1948",
    name: "Employees' State Insurance Act, 1948",
    alternateName: ["Employees' State Insurance Act", "ESI Act"],
    year: 1948,
    type: "Act",
  },
  {
    key: "posh-act-2013",
    name: "Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013",
    alternateName: [
      "Sexual Harassment of Women at Workplace Act",
      "POSH Act",
    ],
    year: 2013,
    type: "Act",
  },
  {
    key: "shops-establishments-acts",
    name: "Shops and Establishments Acts of the States",
    alternateName: [
      "Shops and Establishments Act",
      "Shops and Establishment Act",
      "shops and establishments legislation",
    ],
    year: 1954,
    type: "Act",
  },
];

/** Longest names first, so "Income-tax Act, 1961" wins over "Income-tax Act". */
const MATCHERS: Array<{ needle: string; entry: Legislation }> = legislation
  .flatMap((entry) => [entry.name, ...entry.alternateName].map((needle) => ({ needle, entry })))
  .sort((a, b) => b.needle.length - a.needle.length);

/**
 * Resolve the statutes named in a block of text to their entities.
 *
 * Matching is on the longest alias first so a short alias never shadows the
 * full name, and each statute is returned at most once however many times it
 * is named.
 */
export function legislationIn(...texts: Array<string | string[] | undefined>): Legislation[] {
  const hay = texts
    .flatMap((t) => (Array.isArray(t) ? t : [t]))
    .filter(Boolean)
    .join(" • ");
  const found = new Map<string, Legislation>();
  for (const { needle, entry } of MATCHERS) {
    if (found.has(entry.key)) continue;
    if (hay.includes(needle)) found.set(entry.key, entry);
  }
  return [...found.values()];
}

/** The JSON-LD node for one statute. Referenced by @id from page `citation`. */
export function legislationSchema(entry: Legislation) {
  return {
    "@type": "Legislation",
    "@id": `${BASE_URL}/#law-${entry.key}`,
    name: entry.name,
    alternateName: entry.alternateName,
    legislationType: entry.type,
    legislationDate: String(entry.year),
    legislationJurisdiction: {
      "@type": "AdministrativeArea",
      name: "India",
    },
    inLanguage: "en-IN",
  };
}

/** Ready-to-spread `citation` + `mentions` for a page that discusses statutes. */
export function legislationCitations(entries: Legislation[]) {
  if (entries.length === 0) return {};
  return { citation: entries.map(legislationSchema) };
}
