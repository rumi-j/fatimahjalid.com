// Recent news / activity feed. Keep it newest first: the homepage shows the first
// five entries in this order, and the build fails if a year rises from one entry to the next.
//
// REVIEW NOTE (for Fatima): seeded from items already public on this site (awards, talks,
// papers, the SPARC project). Add new entries here over time - papers accepted, talks
// given, students joining, awards - to keep the homepage feeling current.

export type NewsItem = {
  date: string; // human-readable, e.g. "Apr 2025"
  year: number; // for sorting
  category: "Paper" | "Talk" | "Award" | "Feature" | "Project";
  title: string;
  summary: string;
  url?: string;
};

export const news: NewsItem[] = [
  {
    date: "Jun 2026",
    year: 2026,
    category: "Award",
    title: "Gold at the IEI J&K Women in Engineering Awards 2026",
    summary: "Conferred the Emerging Woman Engineer Award (Gold, first rank) by the Institution of Engineers (India), J&K State Centre.",
    url: "https://kashmirlife.net/iei-jammu-kashmir-felicitates-outstanding-women-engineers-440893/",
  },
  {
    date: "2026",
    year: 2026,
    category: "Feature",
    title: "Featured in the HER@IITD alumni coffee-table book",
    summary: "Profiled among IIT Delhi women alumni for the journey from student to faculty.",
    url: "/documents/her-at-iitd-coffee-table-book.pdf",
  },
  {
    date: "2025",
    year: 2025,
    category: "Award",
    title: "Selected for 'She Is - Women in Chemistry'",
    summary: "Among 75 women recognised for contributions to chemistry by Beyond Black, the Office of the PSA, and the Royal Society of Chemistry.",
    url: "https://books.google.co.in/books/about/She_Is_Women_in_Chemistry.html?id=oR4REQAAQBAJ&redir_esc=y",
  },
  {
    date: "2025",
    year: 2025,
    category: "Talk",
    title: "Invited talk: Toward Carbon-Neutral Olefin Production",
    summary: "Presented at Advances in CCUS, IIT Kanpur.",
  },
  {
    date: "Sep 2025",
    year: 2025,
    category: "Paper",
    title: "New paper on microkinetic insights into water-gas shift catalysis",
    summary: "Published online in The Canadian Journal of Chemical Engineering with M. Z. Farooqi; in print in volume 104 (2026).",
    url: "https://doi.org/10.1002/cjce.70091",
  },
  {
    date: "2024",
    year: 2024,
    category: "Project",
    title: "Co-Investigator on a SPARC-funded catalysis project",
    // PENDING G1: the end month is the one in research.ts until Fatima confirms it.
    summary: "Design of catalytic materials and solvent environment to produce biorenewable chemicals (Ministry of Education). The two-year project was completed in March 2026.",
  },
];

news.forEach((item, i) => {
  if (i > 0 && item.year > news[i - 1].year) {
    throw new Error(`news.ts is not newest first: "${item.title}" (${item.year}) follows an entry from ${news[i - 1].year}.`);
  }
});
