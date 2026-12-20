// Descriptions and dates reflect the public résumé and confirmed role history.
// Community Phages has a known starting year, not an exact appointment date.
export const appointments = [
  { name: "Bernhardt Laboratory", role: "Laboratory Manager", start: "Jan 2019", year: 2019, month: 1, target: "laboratories" },
  { name: "Community Phages", role: "Operations Lead", start: "2022", year: 2022, month: null, target: "community-phages" },
  { name: "Lab Management Network of Professionals", role: "Advisory Board", start: "Dec 2022", year: 2022, month: 12, target: "lmnop" },
  { name: "Abraham Laboratory", role: "Laboratory Manager", start: "Aug 2025", year: 2025, month: 8, target: "laboratories" },
] as const;

export const responsibilities = [
  {
    title: "Budget and staffing decisions",
    description: "Before a lab hires someone or buys a major piece of equipment, I review spending across funding sources and forecast salary costs. I advise the investigator on what the lab can afford and when.",
  },
  {
    title: "Recruitment and onboarding",
    description: "I write job postings, interview candidates and select research technicians and assistants. For prospective postdocs, I’m the main contact from interview scheduling and lab visits through the start date.",
  },
  {
    title: "Capital equipment and facilities",
    description: "I compare instruments and negotiate prices and service contracts with vendors. I coordinate renovations, delivery, installation and safety reviews. I arrange training and maintenance once the equipment arrives.",
  },
  {
    title: "Safety and compliance",
    description: "I train new lab members in our shared biosafety level 2 spaces, keep training records current and prepare both labs for inspections. I also coordinate submissions to the biosafety and animal care committees.",
  },
] as const;

// Week labels follow the published Community Phages 2026 program.
export const summer = [
  "Orientation and field sampling",
  "Screening samples for phages",
  "Isolating phages",
  "Microscopy and DNA extraction",
  "Comparing bacterial hosts",
  "Genome analysis",
  "Preparing posters",
  "Final presentations",
] as const;
