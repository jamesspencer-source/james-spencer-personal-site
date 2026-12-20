import { useEffect, useRef, useState } from "react";
import { appointments, responsibilities, summer } from "./professionalContent";
import { Icon, Wordmark } from "./components/Symbols";
import ConferenceAtlas from "./components/ConferenceAtlas";

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;
const resume = asset("assets/resume/james-m-spencer-resume.pdf");
const linkedIn = "https://www.linkedin.com/in/jamesmspencer/";

function Header() {
  const [expanded, setExpanded] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setExpanded(false);

  useEffect(() => {
    if (!expanded) return;
    const dismiss = (event: PointerEvent) => {
      if (!toggle.current?.parentElement?.contains(event.target as Node)) close();
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [expanded]);

  return (
    <header className="wrap masthead"
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) close(); }}
      onKeyDown={event => {
        if (expanded && event.key === "Escape") {
          close();
          toggle.current?.focus();
        }
      }}>
      <a className="brand" href="#top" aria-label="James M. Spencer, home" onClick={close}><Wordmark /></a>
      <button type="button" ref={toggle} className="toggle" aria-expanded={expanded}
        aria-label={expanded ? "Close navigation" : "Open navigation"} aria-controls="menu"
        onClick={() => setExpanded(!expanded)}>
        <Icon name={expanded ? "close" : "menu"} />
      </button>
      <nav id="menu" aria-label="Main" className={expanded ? "expanded" : ""} onClick={close}>
        <a href="#work">Experience</a>
        <a href="#laboratories">Laboratories</a>
        <a href="#community-phages">Summer program</a>
        <a href="#lmnop">Leadership</a>
        <a href="#background">Background</a>
        <a href="#contact">Contact</a>
      </nav>
      <a className="resume-link" href={resume} aria-label="View résumé, PDF" onClick={close}>
        Résumé <Icon name="out" />
      </a>
    </header>
  );
}

function Introduction() {
  return (
    <div className="wrap intro" id="overview" tabIndex={-1} role="region" aria-labelledby="name">
      <div className="identity">
        <h1 id="name">James M. <span>Spencer</span></h1>
        <p>Research operations</p>
        <span className="location"><Icon name="pin" />Boston, MA</span>
      </div>
      <figure className="portrait">
        <div className="backdrop" aria-hidden="true" />
        <img
          src={asset("assets/images/james-m-spencer-studio-headshot.jpg")}
          srcSet={[720, 1100, 1500].map(w => `${asset(`assets/images/james-m-spencer-studio-headshot-${w}.jpg`)} ${w}w`).join(", ")}
          sizes="(max-width: 542px) 48vw, (max-width: 700px) 260px, (max-width: 1080px) 41vw, (max-width: 1457px) 35vw, 510px"
          width="1996" height="3000" alt="James M. Spencer" fetchPriority="high"
        />
      </figure>
      <div className="summary">
        <p>I lead operations for the Bernhardt and Abraham labs at Harvard Medical School. I also chair the advisory board for the Howard Hughes Medical Institute’s network of about 330 lab managers.</p>
        <div className="actions">
          <a className="primary" href="#work">View experience <Icon name="down" /></a>
          <a className="text-link" href={linkedIn}>LinkedIn <Icon name="out" /></a>
        </div>
      </div>
    </div>
  );
}

// Dates are month-based where known. For year-only appointments the first
// year is shown with an open edge rather than implying a January start.
const firstYear = appointments[0].year;
const months = (year: number, month: number) => (year - firstYear) * 12 + month - 1;

// Start from the December 2026 profile on both server and client. Extend
// the axis after hydration as time passes, without changing the printed dates.
function Experience() {
  const [elapsed, setElapsed] = useState(months(2026, 12));
  useEffect(() => {
    const today = new Date();
    setElapsed(snapshot => Math.max(snapshot, months(today.getFullYear(), today.getMonth() + 1)));
  }, []);
  const fraction = (year: number, month = 1) => `${100 * months(year, month) / elapsed}%`;

  return (
    <section className="wrap experience" id="work" tabIndex={-1} aria-labelledby="experience-title">
      <div className="experience-head">
        <h2 id="experience-title">Current roles</h2>
        <span className="date-label" aria-hidden="true">Start date</span>
        <div className="axis" aria-hidden="true">
          {[2019, 2021, 2023, 2025].map(year => <span key={year} style={{ left: fraction(year) }}>{year}</span>)}
          <span>Present</span>
        </div>
      </div>
      <ul className="tenure">
        {appointments.map(item => (
          <li key={item.name}>
            <a href={`#${item.target}`}>
              <div className="position">
                <strong>{item.name}</strong>
                <span>{item.role}{item.target === "lmnop" && " Chair since July 2025"}</span>
              </div>
              <span className="start">
                <span className="sr">{item.target === "lmnop" ? "Joined the board in " : "Since "}</span>
                {item.start}
              </span>
              <span className="track" aria-hidden="true">
                <span className={item.month ? "tenure-line" : "tenure-line year-only"}
                  style={{ left: fraction(item.year, item.month ?? 1) }} />
                {item.target === "lmnop" && <span className="chair" style={{ left: fraction(2025, 7) }} />}
              </span>
              <Icon name="down" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Laboratories() {
  return (
    <article className="laboratories" id="laboratories" tabIndex={-1} aria-labelledby="lab-title">
      <div className="wrap">
        <div className="lab-intro">
          <div>
            <p className="role">Laboratory Manager II</p>
            <h2 id="lab-title">Harvard Medical School</h2>
            <p className="lead">I manage budgets and lead staff hiring for two labs in the Department of Microbiology. I advise Thomas Bernhardt and Jonathan Abraham on when they can fund a new position or invest in equipment.</p>
            <p className="lab-context">Both are Howard Hughes Medical Institute (HHMI) Investigators. I joined the Bernhardt lab in 2019 and took on the Abraham lab in 2025. I now support about 40 researchers and staff across the two labs.</p>
            <dl className="labs" aria-label="Lab members supported">
              <div>
                <dt><a href="https://bernhardtlab.com/">Bernhardt Laboratory <Icon name="out" /></a></dt>
                <dd>Bacterial growth and cell wall biology</dd>
                <dd>Approximately 20–22 members</dd>
              </div>
              <div>
                <dt><a href="https://abrahamlab.med.harvard.edu/">Abraham Laboratory <Icon name="out" /></a></dt>
                <dd>Viral entry, replication and antibody recognition</dd>
                <dd>Approximately 18–20 members</dd>
              </div>
            </dl>
          </div>
          <figure className="quad">
            <img loading="lazy" src={asset("assets/images/hms-quad-brett-wharton.jpg")} alt="Gordon Hall at the Harvard Medical School Quad." width="1600" height="1066" />
            <figcaption>Harvard Medical School Quad <a href="https://unsplash.com/photos/a-large-white-building-with-a-flag-on-top-aGuFsiB4c3U">Photo by Brett Wharton</a></figcaption>
          </figure>
        </div>
        <div className="responsibilities">
          <div>
            <h3>Laboratory operations</h3>
            <p className="mentoring">I often meet postdocs when they interview here. Years later, I get to help some of those same scientists choose equipment for labs of their own.</p>
          </div>
          <div className="topics">
            {responsibilities.map(item => (
              <details key={item.title} open={item === responsibilities[0] || undefined}>
                <summary>{item.title}</summary>
                <p>{item.description}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

function CommunityPhages() {
  return (
    <article className="wrap program" id="community-phages" tabIndex={-1} aria-labelledby="program-title">
      <div className="program-copy">
        <p className="role">Operations Lead</p>
        <h2 id="program-title">Community Phages</h2>
        <p className="lead">I’ve led operations for this paid, eight‑week research internship since its 2022 pilot. Each summer, eight students from Roxbury Community College join us at Harvard Medical School.</p>
        <p>I manage the budget and coordinate funding with sponsors. Working with 10–15 instructors and staff, I set up the teaching lab and train students and new instructors in lab safety.</p>
        <p>In 2025, students isolated and named <a href="https://jamesspencer-source.github.io/community-phages-site/discoveries/">Flashwig and Spartan</a>, two viruses that infect bacteria. Both are now listed in PhagesDB, a public research database.</p>
        <a className="text-link" href="https://jamesspencer-source.github.io/community-phages-site/">Visit Community Phages <Icon name="out" /></a>
      </div>
      <section className="schedule" aria-labelledby="schedule-title">
        <header>
          <h3 id="schedule-title">Summer 2026</h3>
          <p><a href="https://jamesspencer-source.github.io/community-phages-site/schedule/" aria-label="Summer 2026 schedule, May 18 to July 9">May 18 – July 9 <Icon name="out" /></a></p>
        </header>
        <ol>
          {summer.map((week, index) => (
            <li key={week}>
              <span className="date">Week {index + 1}</span>
              <span>{week}</span>
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}

function Network() {
  return (
    <article className="network" id="lmnop" tabIndex={-1} aria-labelledby="network-title">
      <div className="wrap">
        <div className="network-lead">
          <figure>
            <img loading="lazy" src={asset("assets/images/lmnop-conference-photo-2026-sf.jpg")} width="1800" height="1350" alt="James M. Spencer speaking at the San Francisco regional meeting." />
            <figcaption>UCSF Mission Bay, San Francisco <time dateTime="2026-04-21">April 21, 2026</time></figcaption>
          </figure>
          <div>
            <p className="role">Advisory Board Chair</p>
            <h2 id="network-title">Lab Management Network of Professionals</h2>
            <p className="lead">I joined the LMNOP advisory board as conference lead in December 2022 and became chair in July 2025. I now lead monthly meetings for lab managers across HHMI and work with the board to set priorities for training.</p>
            <p>I connect HHMI teams with the lab managers who use their services. In 2023, I advised the procurement team on how to configure a new purchasing system for research labs.</p>
            <p>In 2026, I helped plan regional meetings in San Francisco and New York. Robin Wray and I co-facilitated the Science Operations Managers panel at both meetings.</p>
          </div>
        </div>
        <div className="archive" id="archive" tabIndex={-1}>
          <h3>Regional and national conferences</h3>
          <ConferenceAtlas />
        </div>
      </div>
    </article>
  );
}

function Background() {
  return (
    <section className="wrap background" id="background" tabIndex={-1} aria-labelledby="background-title">
      <div>
        <h2 id="background-title">Background</h2>
      </div>
      <div>
        <h3>University of Massachusetts Amherst</h3>
        <p className="degree">B.S. in Science and Biochemistry, 2018</p>
        <p>I took on my first lab management responsibilities while working at the bench in Peter Chien’s lab. As a research assistant from 2015 to 2018, I studied how <i>Caulobacter crescentus</i> responds to antibiotic stress.</p>
        <p>During two terms as elected Area Governor, I recruited and trained a 14‑person executive board and secured funding for events in a community of about 6,000 students. I also served as a Resident Advisor and Peer Trainer from 2016 to 2018.</p>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer id="contact" tabIndex={-1} aria-labelledby="contact-title">
      <div className="wrap">
        <div className="contact-main">
          <div>
            <h2 id="contact-title">Contact</h2>
            <p>If you’re building a research team or looking for someone to lead operations across labs, I’d be glad to talk.</p>
          </div>
          <div className="actions">
            <a className="primary" href={linkedIn}>Connect on LinkedIn <Icon name="out" /></a>
            <a href={resume} className="text-link"><Icon name="file" /> Résumé <span className="format">PDF</span></a>
          </div>
        </div>
        <div className="signoff">
          <div>James M. Spencer <span>Boston, Massachusetts</span></div>
          <p>Personal website. Not an official website of Harvard Medical School, HHMI, or affiliated laboratories and programs.</p>
          <a className="text-link" href="#top">Back to top <Icon name="up" /></a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#overview">Skip to content</a>
      <div className="studio" id="top" tabIndex={-1}>
        <Header />
        <Introduction />
      </div>
      <main id="main-content" tabIndex={-1}>
        <Experience />
        <Laboratories />
        <CommunityPhages />
        <Network />
        <Background />
      </main>
      <Contact />
    </>
  );
}
