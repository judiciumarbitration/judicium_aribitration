import { pageProvenance, placeRef } from "@/lib/schemaGraph";
import { legislationIn, legislationCitations } from "@/data/legislation";
import { cityOffices } from "@/data/localBusinessSchemas";
import { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/Section";
import Button from "@/components/Button";
import { getTeamMembers, getTeamMembersPhotoFirst } from "@/data/teamMembers";
import AdvocateGrid from "@/components/AdvocateGrid";
import { testimonials } from "@/data/testimonials";
import { LawIcons } from "@/components/Icons";

const BASE_URL = "https://www.judiciumarbitration.com";

export const metadata: Metadata = {
    // The root layout appends " | Judicium Arbitration". Writing the
    // brand here too rendered it twice - see W4-10.
  title: "About the Firm — Arbitration Lawyers",
  description: "Judicium Arbitration — 20+ years resolving disputes across Delhi NCR, Chandigarh & Jaipur. Meet our arbitration lawyers, mission, values & track record.",
  // Week 10: meta keywords removed — targeting handled in visible content.
  openGraph: {
    title: "About Us | Judicium Arbitration",
    description: "Leading legal experts with 20+ years of experience in North India — Delhi NCR, Chandigarh, Jaipur and beyond.",
    type: "website",
    locale: "en_IN",
    siteName: "Judicium Arbitration",
    url: `${BASE_URL}/about`,
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Judicium Arbitration",
    description: "Leading legal experts with 20+ years of experience in arbitration & ADR across North India.",
  },
  alternates: {
    canonical: `${BASE_URL}/about`,
    languages: {
      "en-IN": `${BASE_URL}/about`,
      "x-default": `${BASE_URL}/about`,
    },
  },
};

// Generate Person schema for team members (E-E-A-T signal)
function generateTeamSchema() {
  const members = getTeamMembers();
  return members.map((member) => ({
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${BASE_URL}/team/${member.slug}#person`,
    url: `${BASE_URL}/team/${member.slug}`,
    name: member.name,
    jobTitle: member.title,
    worksFor: {
      "@type": "LegalService",
      "@id": `${BASE_URL}/#organization`,
      name: "Judicium Arbitration",
      url: BASE_URL,
    },
    description: member.bio,
    knowsAbout: member.specializations,
    ...(member.education.length
      ? {
          alumniOf: member.education.map((edu) => ({
            "@type": "EducationalOrganization",
            name: edu,
          })),
        }
      : {}),
    hasOccupation: {
      "@type": "Occupation",
      name: member.title,
      occupationLocation: {
        "@type": "Country",
        name: "India",
      },
      experienceRequirements: member.experience,
    },
    ...(member.image ? { image: `${BASE_URL}${member.image}` } : {}),
  }));
}

// AboutPage schema — signals E-E-A-T (Experience, Expertise, Authoritativeness, Trust)
const aboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${BASE_URL}/about#aboutpage`,
  url: `${BASE_URL}/about`,
  name: "About Judicium Arbitration",
  description:
    "Learn about Judicium Arbitration — leadership, 20+ years of arbitration & ADR experience, and our footprint across 8 North Indian cities.",
  inLanguage: "en-IN",
  isPartOf: {
    "@type": "WebSite",
    "@id": `${BASE_URL}/#website`,
  },
  ...pageProvenance({
    layer: "phase1",
    modified: "2026-12-31",
    mentions: cityOffices.map((o) => placeRef(o.slug, o.city)),
  }),
  ...legislationCitations(
    legislationIn("Arbitration and Conciliation Act, 1996", "Advocates Act, 1961")
  ),
  about: {
    "@type": "LegalService",
    "@id": `${BASE_URL}/#organization`,
  },
};

// BreadcrumbList schema — site hierarchy signal for SERP breadcrumbs
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": `${BASE_URL}/about#breadcrumb`,
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
    {
      "@type": "ListItem",
      position: 2,
      name: "About Us",
      item: `${BASE_URL}/about`,
    },
  ],
};

// Review schemas — back the AggregateRating(4.9 / 127 ratings / 84 reviews) on the
// organisation entity so Google does not suppress the star rating for policy reasons.
// Each Review is anchored to the LegalService organisation @id.
const reviewSchemas = testimonials.map((t) => ({
  "@context": "https://schema.org",
  "@type": "Review",
  "@id": `${BASE_URL}/about#review-${t.id}`,
  itemReviewed: {
    "@type": "LegalService",
    "@id": `${BASE_URL}/#organization`,
    name: "Judicium Arbitration",
  },
  reviewRating: {
    "@type": "Rating",
    ratingValue: t.rating,
    bestRating: 5,
    worstRating: 1,
  },
  author: {
    "@type": "Person",
    name: t.authorName,
    jobTitle: t.authorTitle,
    address: { "@type": "PostalAddress", addressLocality: t.city, addressCountry: "IN" },
  },
  publisher: {
    "@type": "Organization",
    "@id": `${BASE_URL}/#organization`,
    name: "Judicium Arbitration",
  },
  name: t.headline,
  reviewBody: t.body,
  datePublished: t.datePublished,
  inLanguage: "en-IN",
}));

const aboutFaqs = [
  {
    question: "When was Judicium Arbitration founded and how experienced is the team?",
    answer:
      "Judicium Arbitration was founded in 2003 and brings over 20 years of experience in arbitration and dispute resolution. Our team of senior advocates and specialists has successfully resolved 500+ cases across commercial, banking, real estate, corporate and infrastructure disputes.",
  },
  {
    question: "What makes Judicium Arbitration different from other law firms in Delhi NCR?",
    answer:
      "We combine deep arbitration and ADR expertise with a full-service advisory and litigation practice, strategic offices across eight North Indian cities, and proximity to key forums such as the Delhi High Court, Supreme Court, DIAC and NCLT. Our approach is commercially focused — we aim to resolve disputes efficiently and cost-effectively rather than prolong them.",
  },
  {
    question: "Does Judicium Arbitration handle both domestic and international matters?",
    answer:
      "Yes. We act in domestic arbitration and litigation as well as international commercial arbitration, including institutional proceedings before DIAC, MCIA, ICC, SIAC and LCIA, and the enforcement of foreign arbitral awards in India under the New York Convention.",
  },
  {
    question: "How can I engage Judicium Arbitration?",
    answer:
      "You can reach us by email at Judiciumarbitration@gmail.com, by phone, or through the contact form on our website. We offer an initial consultation to understand your matter and recommend the most effective resolution strategy.",
  },
];

const aboutFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${BASE_URL}/about#faq`,
  mainEntity: aboutFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function AboutPage() {
  const teamSchemas = generateTeamSchema();

  return (
    <main className="min-h-screen pt-20 sm:pt-22 md:pt-24 bg-bg-dark">
      {/* AboutPage + BreadcrumbList schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {/* Person structured data for team members */}
      {teamSchemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      {/* Review structured data — backs AggregateRating */}
      {reviewSchemas.map((schema, index) => (
        <script
          key={`review-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      {/* FAQ structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutFaqSchema) }}
      />
      {/* Hero Section with Premium Background */}
      <section className="relative py-16 sm:py-20 lg:py-24 overflow-hidden bg-bg-dark">
        {/* Premium gradient overlays */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_80%_at_50%_-20%,rgba(240,194,70,0.15),transparent_60%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_80%_80%,rgba(229,179,42,0.10),transparent_50%)]" />
        </div>

        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.04]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, #F0C246 1px, transparent 0)`,
              backgroundSize: '32px 32px',
            }}
          ></div>
        </div>

        {/* Floating Icons */}
        <div className="absolute left-[5%] top-[20%] opacity-[0.12]">
          <LawIcons.Scales className="w-20 h-20 text-gold-primary" />
        </div>
        <div className="absolute right-[8%] bottom-[25%] opacity-[0.10]">
          <LawIcons.Pillar className="w-16 h-16 text-gold-primary" />
        </div>

        {/* Corner frames */}
        <div className="absolute top-6 left-6 w-12 h-12 border-l-2 border-t-2 border-gold-primary/30" />
        <div className="absolute top-6 right-6 w-12 h-12 border-r-2 border-t-2 border-gold-primary/30" />
        <div className="absolute bottom-6 left-6 w-12 h-12 border-l-2 border-b-2 border-gold-primary/30" />
        <div className="absolute bottom-6 right-6 w-12 h-12 border-r-2 border-b-2 border-gold-primary/30" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 text-center">
          {/* Breadcrumb */}
          <nav className="mb-8 text-sm">
            <ol className="flex items-center justify-center gap-2 text-foreground/60">
              <li>
                <Link href="/" className="hover:text-gold-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li className="text-gold-primary">About Us</li>
            </ol>
          </nav>

          {/* Main Heading */}
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-5 py-2 bg-gold-primary/10 border border-gold-primary/30 rounded-full mb-6">
              <LawIcons.Shield className="w-4 h-4 text-gold-primary" />
              <span className="text-gold-secondary text-sm font-semibold uppercase tracking-wider">
                Who We Are
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-gold-primary tracking-tight">
              About Judicium Arbitration
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-foreground/80 max-w-4xl mx-auto leading-relaxed">
              Your trusted partner for arbitration, ADR and commercial dispute resolution —
              serving Delhi NCR, Chandigarh, Jaipur and 8 cities across North India with
              20+ years of legal excellence.
            </p>
          </div>

          {/* Key Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 max-w-5xl mx-auto mt-12">
            {[
              { number: "20+", label: "Years Experience", Icon: LawIcons.Shield },
              { number: "500+", label: "Cases Resolved", Icon: LawIcons.Document },
              { number: "98%", label: "Success Rate", Icon: LawIcons.Trophy },
              { number: "8", label: "Cities Served", Icon: LawIcons.Location },
            ].map((stat, idx) => (
              <div key={idx} className="group relative">
                <div className="absolute inset-0 bg-gold-primary/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative bg-bg-alt-dark p-6 rounded-2xl border border-gold-primary/20 group-hover:border-gold-primary/40 transition-all duration-300">
                  <stat.Icon className="w-6 h-6 text-gold-primary/60 mx-auto mb-2" />
                  <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-gold-primary mb-2">
                    {stat.number}
                  </div>
                  <div className="text-xs sm:text-sm text-foreground/60 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <Section>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content */}
            <div>
              <div className="inline-block px-4 py-2 bg-gold-primary/10 border border-gold-primary/20 rounded-full mb-6">
                <span className="text-gold-secondary text-sm font-semibold uppercase tracking-wider">
                  Our Story
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gold-primary mb-6">
                Building Excellence in Arbitration and Legal Services
              </h2>
              <div className="space-y-4 text-foreground/80 leading-relaxed">
                <p className="text-base sm:text-lg">
                  Judicium Arbitration was founded with a clear vision: to provide world-class arbitration
                  and alternative dispute resolution services in North India. With over 20 years of combined
                  experience, our team has established itself as a trusted name in the legal landscape.
                </p>
                <p className="text-base sm:text-lg">
                  Co-founder Nadeem Qureshi&apos;s extensive 20-year tenure at KKD Court has given us
                  unparalleled insights into the dispute lifecycle and ground realities of India&apos;s
                  legal system, while co-founder Renu Choudhary brings a decade across civil, criminal,
                  commercial and matrimonial disputes alongside arbitration and ADR. That experience,
                  combined with our strategic presence across 8 major cities, enables us to deliver
                  exceptional results for our clients.
                </p>
                <p className="text-base sm:text-lg">
                  We specialize in resolving complex commercial disputes through arbitration, mediation,
                  and conciliation, operating from strategically located offices in New Delhi, Gurgaon, Noida,
                  Chandigarh, Jaipur, Panipat, Prayagraj, and Lucknow.
                </p>
              </div>
            </div>

            {/* Visual Element */}
            <div className="relative">
              <div className="absolute inset-0 bg-gold-primary/20 rounded-3xl blur-3xl"></div>
              <div className="relative bg-linear-to-br from-bg-alt-dark to-bg-dark p-8 sm:p-12 rounded-3xl border border-gold-primary/30">
                <div className="space-y-6">
                  {[
                    { year: "2003", event: "Foundation & Early Years", description: "Established with a vision for excellence in dispute resolution" },
                    { year: "2010", event: "Regional Expansion", description: "Extended services across NCR and Chandigarh" },
                    { year: "2018", event: "Growth & Recognition", description: "Achieved milestone of 500+ successfully resolved cases" },
                    { year: "2024", event: "Leading Position", description: "Recognized as a premier arbitration firm in North India" }
                  ].map((milestone, idx) => (
                    <div key={idx} className="flex gap-4 group">
                      <div className="shrink-0">
                        <div className="w-16 h-16 bg-gold-primary/10 rounded-full flex items-center justify-center group-hover:bg-gold-primary/20 transition-colors duration-300">
                          <span className="text-gold-primary font-bold text-sm">{milestone.year}</span>
                        </div>
                      </div>
                      <div className="flex-1 pt-2">
                        <h3 className="text-lg font-semibold text-gold-secondary mb-1">{milestone.event}</h3>
                        <p className="text-sm text-foreground/70">{milestone.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Mission, Vision & Values */}
      <Section variant="dark">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-2 bg-gold-primary/10 border border-gold-primary/20 rounded-full mb-6">
              <span className="text-gold-secondary text-sm font-semibold uppercase tracking-wider">
                Our Foundation
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gold-primary mb-4">
              Mission, Vision & Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Mission */}
            <div className="group relative bg-bg-alt-dark rounded-3xl border border-gold-primary/20 hover:border-gold-primary/40 transition-all duration-500 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold-primary/10 rounded-full blur-3xl group-hover:w-40 group-hover:h-40 transition-all duration-500"></div>
              <div className="relative z-10 p-8 sm:p-10">
                <div className="w-16 h-16 mb-6 bg-linear-to-br from-gold-primary to-gold-secondary rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-gold-primary/30">
                  <LawIcons.Target className="w-8 h-8 text-black" />
                </div>
                <h3 className="text-2xl font-bold text-gold-secondary mb-4">Our Mission</h3>
                <p className="text-foreground/70 leading-relaxed">
                  To provide efficient, cost-effective and timely commercial dispute resolution services
                  through arbitration, mediation and ADR under the Arbitration and Conciliation Act, 1996,
                  delivering justice with integrity across Delhi NCR, Chandigarh, Jaipur and North India.
                </p>
              </div>
            </div>

            {/* Vision */}
            <div className="group relative bg-bg-alt-dark rounded-3xl border border-gold-primary/20 hover:border-gold-primary/40 transition-all duration-500 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold-secondary/10 rounded-full blur-3xl group-hover:w-40 group-hover:h-40 transition-all duration-500"></div>
              <div className="relative z-10 p-8 sm:p-10">
                <div className="w-16 h-16 mb-6 bg-linear-to-br from-gold-secondary to-gold-primary rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-gold-secondary/30">
                  <LawIcons.Globe className="w-8 h-8 text-black" />
                </div>
                <h3 className="text-2xl font-bold text-gold-secondary mb-4">Our Vision</h3>
                <p className="text-foreground/70 leading-relaxed">
                  To be the most trusted and preferred arbitration and dispute resolution firm in India,
                  setting benchmarks for professional excellence and client satisfaction.
                </p>
              </div>
            </div>

            {/* Values */}
            <div className="group relative bg-bg-alt-dark rounded-3xl border border-gold-primary/20 hover:border-gold-primary/40 transition-all duration-500 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold-primary/10 rounded-full blur-3xl group-hover:w-40 group-hover:h-40 transition-all duration-500"></div>
              <div className="relative z-10 p-8 sm:p-10">
                <div className="w-16 h-16 mb-6 bg-linear-to-br from-gold-primary to-gold-secondary rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-gold-primary/30">
                  <LawIcons.Shield className="w-8 h-8 text-black" />
                </div>
                <h3 className="text-2xl font-bold text-gold-secondary mb-4">Our Values</h3>
                <ul className="space-y-2 text-foreground/70">
                  <li className="flex items-start gap-2">
                    <span className="text-gold-primary mt-1">•</span>
                    <span>Integrity & Ethics</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold-primary mt-1">•</span>
                    <span>Excellence & Quality</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold-primary mt-1">•</span>
                    <span>Client-Centric Focus</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold-primary mt-1">•</span>
                    <span>Innovation & Efficiency</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Our Team Section — cards linking to the per-advocate profiles */}
      <Section>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-block px-4 py-2 bg-gold-primary/10 border border-gold-primary/20 rounded-full mb-6">
              <span className="text-gold-secondary text-sm font-semibold uppercase tracking-wider">
                Meet Our Team
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gold-primary mb-4">
              Expert Arbitration Lawyers & Legal Professionals
            </h2>
            <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
              Our North India legal team brings decades of combined experience and deep expertise in
              arbitration, ADR, commercial dispute resolution and Indian legal practice across
              Delhi NCR, Chandigarh and Jaipur. Open a profile for that advocate&apos;s practice
              areas, qualifications and the courts they appear before.
            </p>
          </div>

          <AdvocateGrid members={getTeamMembersPhotoFirst()} />

          <div className="mt-12 text-center">
            <Button href="/team" variant="outline">
              View all advocate profiles
            </Button>
          </div>
        </div>
      </Section>


      {/* Our Presence */}
      <Section variant="dark">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-2 bg-gold-primary/10 border border-gold-primary/20 rounded-full mb-6">
              <span className="text-gold-secondary text-sm font-semibold uppercase tracking-wider">
                Our Network
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gold-primary mb-4">
              Strategic Presence Across North India
            </h2>
            <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
              Serving 8 major cities with offices strategically positioned in key commercial
              and legal hubs
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[
              { name: "New Delhi", Icon: LawIcons.Landmark, desc: "Headquarters & Primary Office" },
              { name: "Gurgaon", Icon: LawIcons.Building, desc: "Corporate Hub" },
              { name: "Noida", Icon: LawIcons.City, desc: "Commercial Center" },
              { name: "Chandigarh", Icon: LawIcons.Landmark, desc: "Regional Office" },
              { name: "Jaipur", Icon: LawIcons.Pillar, desc: "Rajasthan Hub" },
              { name: "Panipat", Icon: LawIcons.City, desc: "Service Center" },
              { name: "Prayagraj", Icon: LawIcons.Landmark, desc: "Eastern UP Hub" },
              { name: "Lucknow", Icon: LawIcons.Building, desc: "State Capital" },
            ].map((city, idx) => (
              <div
                key={idx}
                className="group relative bg-bg-alt-dark p-6 rounded-2xl border border-gold-primary/20 hover:border-gold-primary/40 transition-all duration-300 text-center overflow-hidden"
              >
                <div className="absolute inset-0 bg-gold-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <div className="w-14 h-14 mx-auto mb-4 bg-linear-to-br from-gold-primary to-gold-secondary rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-gold-primary/30">
                    <city.Icon className="w-7 h-7 text-black" />
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-gold-primary transition-colors mb-2">
                    {city.name}
                  </h3>
                  <p className="text-xs text-foreground/60">{city.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-linear-to-r from-gold-primary/20 to-gold-secondary/20 rounded-2xl blur-xl"></div>
              <div className="relative bg-bg-alt-dark p-8 rounded-2xl border border-gold-primary/30">
                <div className="flex items-center justify-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-linear-to-br from-gold-primary to-gold-secondary rounded-xl flex items-center justify-center shadow-lg shadow-gold-primary/30">
                    <LawIcons.Location className="w-6 h-6 text-black" />
                  </div>
                  <span className="text-gold-primary font-bold text-xl">Strategic Positioning</span>
                </div>
                <p className="text-white/70 text-lg max-w-3xl">
                  Our offices are located near major courts, arbitration centers, and commercial districts, ensuring
                  accessibility and efficient service delivery across North India.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Why Choose Us */}
      <Section>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-2 bg-gold-primary/10 border border-gold-primary/20 rounded-full mb-6">
              <span className="text-gold-secondary text-sm font-semibold uppercase tracking-wider">
                Our Advantage
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gold-primary mb-4">
              Why Choose Judicium Arbitration?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                Icon: LawIcons.Target,
                title: "Strategic Location",
                description: "Offices in key legal and commercial centers including Delhi, Gurgaon, Noida, Chandigarh, and Jaipur"
              },
              {
                Icon: LawIcons.Scales,
                title: "Deep Legal Expertise",
                description: "20+ years of combined experience with intricate understanding of Indian arbitration laws and procedures"
              },
              {
                Icon: LawIcons.Chart,
                title: "Proven Track Record",
                description: "Successfully resolved 500+ cases with 98% success rate across diverse sectors and practice areas"
              },
              {
                Icon: LawIcons.Handshake,
                title: "Client-Centric Approach",
                description: "Tailored legal solutions aligned with business objectives and commercial realities"
              },
              {
                Icon: LawIcons.Lightning,
                title: "Efficient Resolution",
                description: "Strategic focus on timely and cost-effective dispute resolution mechanisms"
              },
              {
                Icon: LawIcons.Globe,
                title: "Comprehensive Services",
                description: "Full-service legal advisory across 20+ practice areas serving diverse industries"
              },
              {
                Icon: LawIcons.Landmark,
                title: "Court Proximity",
                description: "Strategic presence near Supreme Court, High Courts, and DIAC for efficient litigation"
              },
              {
                Icon: LawIcons.Document,
                title: "Sector Expertise",
                description: "Specialized knowledge across banking, real estate, corporate, IP, and infrastructure sectors"
              },
              {
                Icon: LawIcons.Trophy,
                title: "Quality Standards",
                description: "Commitment to highest professional standards, ethics, and client confidentiality"
              }
            ].map((item, idx) => (
              <div
                key={idx}
                className="group relative bg-bg-alt-dark p-8 rounded-2xl border border-gold-primary/20 hover:border-gold-primary/40 transition-all duration-300 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gold-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <div className="w-14 h-14 mb-5 bg-linear-to-br from-gold-primary to-gold-secondary rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-gold-primary/30">
                    <item.Icon className="w-7 h-7 text-black" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-gold-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-foreground/70 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Testimonials Section — visible surface backing AggregateRating 4.9/5 */}
      <Section>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-5 py-2 bg-gold-primary/10 border border-gold-primary/30 rounded-full mb-6">
              <LawIcons.Trophy className="w-4 h-4 text-gold-primary" />
              <span className="text-gold-secondary text-sm font-semibold uppercase tracking-wider">
                Client Testimonials
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gold-primary mb-3">
              What Our Clients Say
            </h2>
            <div className="flex items-center justify-center gap-2 mb-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  className="w-5 h-5 text-gold-primary"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.158c.969 0 1.371 1.24.588 1.81l-3.364 2.444a1 1 0 00-.364 1.118l1.286 3.957c.3.922-.755 1.688-1.54 1.118l-3.364-2.444a1 1 0 00-1.176 0l-3.364 2.444c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 00-.364-1.118L2.05 9.384c-.783-.57-.38-1.81.588-1.81h4.158a1 1 0 00.95-.69l1.286-3.957z" />
                </svg>
              ))}
            </div>
            <p className="text-foreground/65 text-sm sm:text-base">
              <span className="text-gold-primary font-semibold">4.9 / 5</span> ·
              Based on 127 client ratings across our 8 offices
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {testimonials.map((t) => (
              <article
                key={t.id}
                className="relative bg-bg-alt-dark border border-gold-primary/20 rounded-2xl p-6 sm:p-7 hover:border-gold-primary/40 transition-colors"
              >
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <svg
                      key={i}
                      className="w-4 h-4 text-gold-primary"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.158c.969 0 1.371 1.24.588 1.81l-3.364 2.444a1 1 0 00-.364 1.118l1.286 3.957c.3.922-.755 1.688-1.54 1.118l-3.364-2.444a1 1 0 00-1.176 0l-3.364 2.444c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 00-.364-1.118L2.05 9.384c-.783-.57-.38-1.81.588-1.81h4.158a1 1 0 00.95-.69l1.286-3.957z" />
                    </svg>
                  ))}
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-gold-secondary mb-2 leading-snug">
                  "{t.headline}"
                </h3>
                <p className="text-sm text-foreground/75 leading-relaxed mb-5">
                  {t.body}
                </p>
                <div className="pt-4 border-t border-gold-primary/10">
                  <div className="text-sm font-semibold text-foreground/90">
                    {t.authorName}
                  </div>
                  <div className="text-xs text-foreground/55">
                    {t.authorTitle} · {t.city}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Section>

      {/* FAQ Section */}
      <Section variant="dark">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <div className="inline-block px-4 py-2 bg-gold-primary/10 border border-gold-primary/20 rounded-full mb-4">
              <span className="text-gold-secondary text-sm font-semibold uppercase tracking-wider">
                FAQs
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gold-primary">
              About the Firm — Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4 sm:space-y-6">
            {aboutFaqs.map((faq, index) => (
              <div
                key={index}
                className="bg-linear-to-br from-bg-alt-dark to-bg-dark p-6 sm:p-8 rounded-xl border border-gold-primary/20"
              >
                <h3 className="faq-question text-lg sm:text-xl font-semibold text-gold-secondary mb-3">
                  {faq.question}
                </h3>
                <p className="faq-answer text-sm sm:text-base text-foreground/80 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <Section variant="gold">
        {/* Floating decorative icons */}
        <div className="absolute left-[5%] top-[25%] opacity-[0.12]">
          <LawIcons.Scales className="w-16 h-16 text-gold-primary" />
        </div>
        <div className="absolute right-[8%] bottom-[25%] opacity-[0.10]">
          <LawIcons.Handshake className="w-20 h-20 text-gold-primary" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="relative">
            <div className="absolute inset-0 bg-linear-to-r from-gold-primary/30 via-gold-primary/20 to-gold-secondary/30 rounded-3xl blur-xl"></div>
            <div className="relative bg-linear-to-r from-gold-primary/20 to-gold-secondary/20 p-10 sm:p-12 md:p-16 rounded-3xl border border-gold-primary/40 overflow-hidden text-center">
              <div
                className="absolute inset-0 opacity-[0.04]"
                style={{
                  backgroundImage: 'radial-gradient(circle at 1px 1px, #F0C246 1px, transparent 0)',
                  backgroundSize: '24px 24px',
                }}
              ></div>
              <div className="relative z-10">
                <div className="w-20 h-20 mx-auto mb-6 bg-linear-to-br from-gold-primary to-gold-secondary rounded-2xl flex items-center justify-center shadow-lg shadow-gold-primary/40">
                  <LawIcons.Shield className="w-10 h-10 text-black" />
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
                  Partner With Us for Your <span className="text-gold-primary">Legal Needs</span>
                </h2>
                <p className="text-lg sm:text-xl text-white/70 mb-8 max-w-2xl mx-auto">
                  Experience the Judicium difference. Let our expert team guide you through your legal
                  challenges with professionalism and dedication.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button variant="primary" size="lg" href="/contact">
                    Get In Touch
                  </Button>
                  <Button variant="secondary" size="lg" href="/practice-areas">
                    Our Services
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
