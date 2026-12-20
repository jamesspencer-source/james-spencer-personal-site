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
    title: "Financial planning and staffing",
    description: "Before we open a position, I forecast how long the lab can fund it. I account for existing salaries, planned purchases and the costs each sponsor will cover.",
  },
  {
    title: "Hiring and staff development",
    description: "I lead interviews, select research technicians and assistants, and help plan their training. I’m the main contact for postdoctoral candidates from their first interview through their start date.",
  },
  {
    title: "Capital equipment and facilities",
    description: "I compare purchase, installation and maintenance costs before we choose an instrument. I negotiate prices and service contracts, then coordinate renovations, installation and training.",
  },
  {
    title: "Research safety and compliance",
    description: "I train new lab members to work in shared biosafety level 2 spaces across two buildings. I prepare both labs for inspections and coordinate submissions to the biosafety and animal care committees.",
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
