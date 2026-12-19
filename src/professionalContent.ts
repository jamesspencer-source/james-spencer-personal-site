// Public role details only. The two headcounts describe researchers and staff supported.
export const responsibilities = [
  {
    title: "Funding and purchasing",
    description: "I work with each investigator to project staffing costs, review spending across funding sources and decide when the lab can make a major purchase.",
  },
  {
    title: "Hiring and onboarding",
    description: "I lead staff searches and interviews, arrange visits for prospective postdocs and coordinate start dates, training and lab access for new hires.",
  },
  {
    title: "Equipment and facilities",
    description: "I compare quotes, coordinate renovations and equipment installations, and manage service contracts so the lab has a plan for repairs.",
  },
  {
    title: "Research compliance",
    description: "I coordinate biosafety and animal care committee submissions, keep training records current and prepare the labs for inspections.",
  },
] as const;

export const internship = [
  {
    title: "Before the summer",
    description: "I coordinate funding, recruitment and hiring. I also arrange lab access, equipment, supplies and biosafety training for students and instructors.",
  },
  {
    title: "During the eight weeks",
    description: "I keep the lab supplied, help students and instructors with day-to-day issues and arrange field trips and visits with program partners.",
  },
  {
    title: "After the poster session",
    description: "I reconcile program expenses, coordinate student departures and reset the lab for its next use.",
  },
] as const;
