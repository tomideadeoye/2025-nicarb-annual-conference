export interface Slide {
  title: string;
  subtitle?: string;
  logos?: string[];
  presenter?: string;
  type: 'title' | 'content' | 'stats' | 'quote' | 'areas' | 'outcomes' | 'roadmap' | 'twoColumn' | 'thankyou';
  bullets?: BulletPoint[];
  stats?: { value: string; label: string; subtext?: string }[];
  quote?: string;
  quoteAuthor?: string;
  areas?: { icon: string; title: string; description: string }[];
  highlight?: string;
  contactInfo?: { label: string; value: string }[];
  leftColumn?: { title: string; items: string[] };
  rightColumn?: { title: string; items: string[] };
  roadmapSteps?: { step: number; title: string; description: string }[];
  bottomImage?: string;
}

export interface BulletPoint {
  text: string;
  bold?: string; // Text to bold within the bullet
  emphasis?: boolean; // Make entire bullet emphasized
}

export const slides: Slide[] = [
  // Slide 1: Title
  {
    title: "Potential Areas of Collaboration Between the Federal Government of Nigeria and NICArb",
    subtitle: "Strengthening Nigeria's Dispute-Resolution Framework",
    logos: ["/NICARB-LOGO-GREEN-BOLD.webp"],
    presenter: "Nigerian Institute of Chartered Arbitrators (NICArb)",
    type: "title"
  },
  
  // Slide 2: Background - with callout box
  {
    title: "Background",
    type: "content",
    highlight: "Nigeria's commercial landscape continues to expand, driven by complex contracts, PPP infrastructure, energy-sector transactions, and cross-border investments.",
    bullets: [
      { text: "Rising number of arbitration proceedings involving the Federal Government—both domestic and international", bold: "Rising number" },
      { text: "Urgent need to strengthen government's dispute-management capacity", bold: "Urgent need" },
      { text: "African governments increasingly recognise drawbacks of relying on foreign arbitrators", bold: "drawbacks" },
      { text: "Africa now home to a growing pool of internationally recognised arbitrators" },
      { text: "Nigeria uniquely positioned to lead this shift with its depth of legal talent", bold: "uniquely positioned", emphasis: true }
    ]
  },
  
  // Slide 3: The Challenge - Two Column Layout
  {
    title: "The Challenge",
    type: "twoColumn",
    highlight: "Reliance on foreign expertise imposes significant financial costs and overlooks regional nuances.",
    leftColumn: {
      title: "Current Problems",
      items: [
        "Heavy dependence on foreign arbitrators",
        "High financial costs & FX exposure",
        "Limited contextual understanding"
      ]
    },
    rightColumn: {
      title: "Structural Gaps",
      items: [
        "No dedicated ADR Department in MoJ",
        "Inadequate MDA dispute prevention",
        "Need for sustainable capacity-building"
      ]
    }
  },
  
  // Slide 4: Why This Collaboration Matters
  {
    title: "Why This Collaboration Matters",
    type: "quote",
    quote: "African disputes deserve solutions led by African professionals.",
    quoteAuthor: "NICArb's Core Belief",
    bullets: [
      { text: "Strengthening Nigeria's autonomy in managing high-value disputes", bold: "autonomy" },
      { text: "Enhancing quality of government contracting and dispute clauses" },
      { text: "Improving national and international investor confidence", bold: "investor confidence" },
      { text: "Developing a sustainable pipeline of capable Nigerian arbitrators" },
      { text: "Positioning Nigeria as the leading arbitration hub in Africa", bold: "leading arbitration hub", emphasis: true }
    ]
  },
  
  // Slide 5: Purpose - with visual emphasis
  {
    title: "Purpose of Collaboration",
    type: "content",
    highlight: "The primary goal: Build robust, specialised institutional capacity within the Federal Ministry of Justice.",
    bullets: [
      { text: "Establishment of a dedicated Arbitration & ADR Department—not subsumed under Civil Litigation", bold: "dedicated Arbitration & ADR Department", emphasis: true },
      { text: "Development of strong, sustainable in-house arbitration capacity", bold: "in-house" },
      { text: "Effective management and strategic representation of Nigeria's interests" },
      { text: "Modernising Nigeria's dispute-resolution mechanisms to global standards", bold: "global standards" }
    ]
  },
  
  // Slide 6: Key Areas Overview - Icon Grid
  {
    title: "Key Areas of Collaboration",
    type: "areas",
    areas: [
      { icon: "⚖️", title: "Policy Development", description: "Legislative Reform & Think Tank" },
      { icon: "🎓", title: "Capacity Building", description: "Training & Certification" },
      { icon: "🏛️", title: "Institutional Strengthening", description: "Centres & Systems" },
      { icon: "📋", title: "Dispute Prevention", description: "Model Clauses & Frameworks" },
      { icon: "📢", title: "Public Engagement", description: "Advocacy & Education" },
      { icon: "🌍", title: "Global Positioning", description: "Investment Attraction" }
    ]
  },
  
  // Slide 7: Policy & Legislative Reform
  {
    title: "Policy Development & Legislative Reform",
    type: "content",
    highlight: "Building sustainable in-house capacity through structured knowledge transfer.",
    bullets: [
      { text: "Joint NICArb–FGN Think Tank on dispute-prevention strategies", bold: "Think Tank" },
      { text: "Comprehensive review and reform of arbitration/ADR legislation" },
      { text: "3-year capacity transfer programme for Ministry of Justice staff", bold: "3-year", emphasis: true },
      { text: "NICArb-led technical committees supporting MoJ, BPP, and National Assembly" },
      { text: "Alignment with international standards to elevate Nigeria as a credible seat of arbitration" }
    ]
  },
  
  // Slide 8: Capacity Building - Two Column
  {
    title: "Capacity Building & Training",
    type: "twoColumn",
    highlight: "Expanding Nigeria's pool of skilled arbitrators and neutrals.",
    leftColumn: {
      title: "Judicial Training",
      items: [
        "Nationwide training for judges & magistrates",
        "Arbitration-friendly jurisprudence",
        "Enforcement of arbitral awards"
      ]
    },
    rightColumn: {
      title: "Sector-Specific Training",
      items: [
        "Power & Oil & Gas MDAs",
        "Transport & ICT sectors",
        "Certification pathways for arbitrators"
      ]
    }
  },
  
  // Slide 9: Institutional Strengthening
  {
    title: "Institutional Strengthening",
    type: "content",
    highlight: "Enhancing Nigeria's global ranking as a preferred arbitration destination.",
    bullets: [
      { text: "Support in establishing government-backed arbitration centres nationwide", bold: "arbitration centres" },
      { text: "Design of modern case-management systems" },
      { text: "Development of ADR protocols for MDAs and regulatory bodies" },
      { text: "Technical assistance for mediation centre infrastructure" },
      { text: "Collaboration to improve Nigeria's ease-of-doing-business metrics", bold: "ease-of-doing-business" }
    ]
  },
  
  // Slide 10: Dispute Prevention
  {
    title: "Dispute Prevention & Contracting",
    type: "content",
    highlight: "Better-drafted contracts reduce exposure from poorly constructed dispute clauses.",
    bullets: [
      { text: "Development of model arbitration clauses for all government contracts", bold: "model arbitration clauses", emphasis: true },
      { text: "Standardised ADR frameworks for use across MDAs" },
      { text: "Joint advisory on early neutral evaluation and structured settlements" },
      { text: "Establishment of internal dispute-prevention units within MDAs", bold: "dispute-prevention units" },
      { text: "Continuous NICArb technical assistance and review" }
    ]
  },
  
  // Slide 11: Public Engagement & Global Positioning
  {
    title: "Engagement & Global Positioning",
    type: "content",
    highlight: "Promoting Nigeria as the leading arbitration hub in West Africa.",
    bullets: [
      { text: "National ADR awareness campaigns targeting businesses and state governments" },
      { text: "Annual FGN–NICArb ADR Summit to showcase reforms", bold: "Annual FGN–NICArb ADR Summit" },
      { text: "Publication of policy briefs, white papers, and national ADR guidelines" },
      { text: "Co-branded initiatives promoting Nigeria as arbitration-friendly" },
      { text: "Cross-border ADR frameworks aligned with AfCFTA objectives", bold: "AfCFTA" }
    ]
  },
  
  // Slide 12: Expected Outcomes - Grid Layout
  {
    title: "Expected Outcomes",
    type: "outcomes",
    bullets: [
      { text: "Shortened dispute-resolution timelines", bold: "Shortened" },
      { text: "Reduced court congestion nationwide", bold: "Reduced" },
      { text: "Stronger commercial and investment environment", bold: "Stronger" },
      { text: "Increased number of skilled Nigerian arbitrators", bold: "Increased" },
      { text: "Better-managed government contracts", bold: "Better-managed" },
      { text: "Enhanced investor confidence", bold: "Enhanced" }
    ]
  },
  
  // Slide 13: Why NICArb - HUGE Stats
  {
    title: "Why NICArb?",
    type: "stats",
    stats: [
      { value: "18", label: "Branches", subtext: "Across Nigeria" },
      { value: "36", label: "States", subtext: "Complete Coverage" },
      { value: "8,500+", label: "Members", subtext: "Nationwide Network" }
    ],
    bullets: [
      { text: "Retired and serving Justices—from courts of first instance to the Supreme Court", bold: "Supreme Court" },
      { text: "Senior Advocates of Nigeria (SANs) and senior legal practitioners", bold: "SANs" },
      { text: "Captains of industry and top professionals from diverse backgrounds" }
    ]
  },
  
  // Slide 14: NICArb Value Proposition
  {
    title: "NICArb Value Proposition",
    type: "content",
    highlight: "Deep institutional expertise backed by a robust network of reputable arbitrators.",
    bullets: [
      { text: "Decades of experience in arbitration training and professional certification", bold: "Decades" },
      { text: "Extensive network of internationally recognised Nigerian arbitrators" },
      { text: "Tested frameworks for capacity development and knowledge transfer" },
      { text: "Commitment to African-led dispute resolution", bold: "African-led", emphasis: true },
      { text: "Ready infrastructure for immediate partnership implementation" }
    ]
  },
  
  // Slide 15: Conclusion & Next Steps - ROADMAP
  {
    title: "Next Steps: The Roadmap",
    type: "roadmap",
    highlight: "Together, we can deliver sustainable, long-term improvements to Nigeria's dispute-resolution ecosystem.",
    roadmapSteps: [
      { step: 1, title: "Invitation", description: "Formal invitation to NICArb" },
      { step: 2, title: "Proposal", description: "Comprehensive proposal submission" },
      { step: 3, title: "Planning", description: "Timelines, budgets, KPIs" },
      { step: 4, title: "Team", description: "Joint coordination team" },
      { step: 5, title: "Launch", description: "Partnership implementation" }
    ]
  },
  
  // Slide 16: Thank You
  {
    title: "Thank You",
    type: "thankyou",
    subtitle: "We look forward to partnering with the Federal Government of Nigeria",
    contactInfo: [
      { label: "Institution", value: "Nigerian Institute of Chartered Arbitrators (NICArb)" },
      { label: "Website", value: "www.nicarb.org" },
      { label: "Invitation", value: "Questions & Discussion Welcome" }
    ]
  }
];
