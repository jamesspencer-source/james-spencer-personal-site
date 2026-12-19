import { Component, lazy, Suspense, useState, type ReactNode } from "react";
import { internship, responsibilities } from "./professionalContent";

const ConferenceAtlas = lazy(() => import("./components/ConferenceAtlas"));
const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;
const resume = asset("assets/resume/james-m-spencer-resume.pdf");
const linkedIn = "https://www.linkedin.com/in/jamesmspencer/";

function Arrow({ direction = "out" }: { direction?: "out" | "down" | "up" }) {
  return (
    <svg className={`arrow ${direction}`} aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  );
}

function Header() {
  return (
    <header className="page masthead" id="top" tabIndex={-1}>
      <a className="brand" href="#top" aria-label="James M. Spencer, home">
        <img alt="" src={asset("assets/images/monogram.svg")} width="82" height="45" />
      </a>
      <nav aria-label="Main">
        <a href="#work">Work</a>
        <a href="#background">Background</a>
        <a href="#contact">Contact</a>
      </nav>
      <a className="resume" href={resume} aria-label="View résumé, PDF">
        Résumé <Arrow />
      </a>
    </header>
  );
}

function Introduction() {
  return (
    <section id="overview" className="page introduction" tabIndex={-1} aria-labelledby="name">
      <div className="intro-copy">
        <p className="profession">Research operations</p>
        <h1 id="name">James M. <em>Spencer</em></h1>
        <p className="intro-text">
          I manage operations for the <a href="#laboratories">Bernhardt and Abraham labs</a> at Harvard Medical School.
          I help run a <a href="#community-phages">summer research internship</a> and
          chair the advisory board for a <a href="#lmnop">national network of lab managers</a>.
        </p>
        <a className="explore" href="#work"><span><Arrow direction="down" /></span> My work</a>
      </div>
      <div className="portrait">
        <figure className="portrait-print">
          <img
            src={asset("assets/images/james-m-spencer-studio-headshot.jpg")}
            srcSet={[720, 1100, 1500].map(w => `${asset(`assets/images/james-m-spencer-studio-headshot-${w}.jpg`)} ${w}w`).join(", ")}
            sizes="(max-width: 740px) 63vw, (max-width: 1270px) 30vw, 380px"
            width="1996" height="3000" alt="James M. Spencer" fetchPriority="high"
          />
        </figure>
        <img className="postmark" src={asset("assets/images/boston.svg")} width="289" height="186" alt="Boston, Massachusetts" />
      </div>
    </section>
  );
}

function Notes({ entries }: { entries: readonly { title: string; description: string }[] }) {
  return (
    <div className="notes">
      {entries.map(entry => (
        <details key={entry.title}>
          <summary>{entry.title}</summary>
          <p>{entry.description}</p>
        </details>
      ))}
    </div>
  );
}

function Laboratories() {
  return (
    <article id="laboratories" className="feature labs" tabIndex={-1} aria-labelledby="labs-title">
      <div className="story">
        <p className="byline">Laboratory Manager <span>Since 2019</span></p>
        <h3 id="labs-title">Two labs at Harvard Medical School</h3>
        <p>I support about 40 people in the Department of Microbiology. Each lab has its own research priorities, space and budget. Both are led by Howard Hughes Medical Institute (HHMI) Investigators.</p>
        <p>Before we hire a staff member, the investigator and I work out how to fund the position. I lead the search, then arrange training, building access and workspace for the new hire.</p>
        <Notes entries={responsibilities} />
      </div>
      <div className="campus">
        <figure>
          <img loading="lazy" src={asset("assets/images/hms-quad-brett-wharton.jpg")} alt="Gordon Hall across the Harvard Medical School Quad." width="1600" height="1066" />
          <figcaption>Harvard Medical School Quad <a href="https://unsplash.com/photos/a-large-white-building-with-a-flag-on-top-aGuFsiB4c3U">Photo by Brett Wharton</a></figcaption>
        </figure>
        <dl className="roster" aria-label="Lab members supported">
          <div>
            <dt><a href="https://bernhardtlab.com/">Bernhardt Laboratory <Arrow /></a></dt>
            <dd>Since January 2019</dd>
            <dd>Approximately 20–22 members</dd>
          </div>
          <div>
            <dt><a href="https://abrahamlab.med.harvard.edu/">Abraham Laboratory <Arrow /></a></dt>
            <dd>Since August 2025</dd>
            <dd>Approximately 18–20 members</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}

function CommunityPhages() {
  return (
    <article id="community-phages" className="feature internship" tabIndex={-1} aria-labelledby="phages-title">
      <div className="story">
        <p className="byline">Operations Lead <span>Since 2022</span></p>
        <h3 id="phages-title"><a href="https://phages.hms.harvard.edu/">Community Phages <Arrow /></a></h3>
        <p>Each summer, eight Roxbury Community College students join a paid research internship at Harvard Medical School. Over eight weeks, they look for bacteriophages in environmental samples and present their findings at a poster session.</p>
        <p>I coordinate funding and hiring, set up the teaching lab and support the <span className="range">10–15</span> members of the instructional team.</p>
        <Notes entries={internship} />
      </div>
      <figure className="illustration">
        <img loading="lazy" src={asset("assets/images/phage.svg")} alt="Illustration of a bacteriophage with a many-sided head, a tail and long tail fibers." width="600" height="480" />
        <figcaption>A bacteriophage, a virus that infects bacteria</figcaption>
      </figure>
    </article>
  );
}

class MapBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="fallback">
        <p>Washington, DC hosted national meetings in 2023 and 2025. Planning is underway for 2027.</p>
        <p>Regional meetings took place in Boston in 2024, San Francisco on April 21, 2026 and New York City on May 19, 2026.</p>
      </div>
    );
  }
}

function Network() {
  const [opened, setOpened] = useState(false);
  return (
    <article id="lmnop" className="feature network" tabIndex={-1} aria-labelledby="network-title">
      <div className="story">
        <p className="byline">Advisory Board Chair <span>Since July 2025</span></p>
        <h3 id="network-title">Lab Management Network of Professionals</h3>
        <p>HHMI’s network brings together about 330 lab managers. I joined the LMNOP advisory board in December 2022. As chair, I help set priorities, invite speakers and plan regional and national conferences.</p>
        <p>At the 2026 LMNOP meetings in San Francisco and New York, Robin Wray and I co-facilitated panels with science operations managers. Lab managers also compared notes on onboarding, budgets and inventory.</p>
        <button type="button" className="archive-button" aria-controls="archive" aria-expanded={opened} onClick={() => setOpened(!opened)}>
          {opened ? "Close conference map" : "View conference map"} <Arrow direction={opened ? "up" : "down"} />
        </button>
      </div>
      <figure className="meeting">
        <img loading="lazy" src={asset("assets/images/lmnop-conference-photo-2026-sf.jpg")} width="1800" height="1350" alt="James M. Spencer speaking at the LMNOP regional meeting in San Francisco." />
        <figcaption>UCSF Mission Bay, San Francisco <time dateTime="2026-04-21">April 21, 2026</time></figcaption>
      </figure>
      <div id="archive" hidden={!opened}>
        {opened && (
          <MapBoundary>
            <Suspense fallback={<p role="status">Loading conference map…</p>}><ConferenceAtlas /></Suspense>
          </MapBoundary>
        )}
      </div>
    </article>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Introduction />
        <section id="work" className="work page" tabIndex={-1} aria-labelledby="work-title">
          <h2 id="work-title">My work</h2>
          <Laboratories />
          <CommunityPhages />
          <Network />
        </section>
        <section className="page background" id="background" tabIndex={-1} aria-labelledby="background-title">
          <h2 id="background-title">Background</h2>
          <div>
            <p>I started at the bench in Peter Chien’s lab at UMass Amherst. As a research assistant from 2015 to 2018, I studied how <i>Caulobacter crescentus</i> responds to antibiotic stress.</p>
            <p>From 2016 to 2018, I supported students and trained new staff as a Resident Advisor and Peer Trainer. As elected Area Governor, I recruited a student board and secured funding for campus events.</p>
            <p>I earned my B.S. in Science and Biochemistry from the University of Massachusetts Amherst in 2018.</p>
          </div>
        </section>
        <section id="contact" tabIndex={-1} className="contact" aria-labelledby="contact-title">
          <div className="page closing">
            <div>
              <h2 id="contact-title">Get in touch</h2>
              <p>If you’d like to talk about lab management, research programs or a potential role, you can reach me on LinkedIn.</p>
            </div>
            <div className="contact-links">
              <a href={linkedIn}>Connect on LinkedIn <Arrow /></a>
              <a href={resume}>View my résumé <small>PDF</small> <Arrow /></a>
            </div>
          </div>
        </section>
      </main>
      <footer className="page">
        <div>James M. Spencer <span>Boston, MA</span></div>
        <p>Personal website. Not an official website of Harvard Medical School, HHMI, or affiliated laboratories and programs.</p>
        <a href="#top">Back to top <Arrow direction="up" /></a>
      </footer>
    </>
  );
}
