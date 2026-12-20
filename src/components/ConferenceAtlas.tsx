import { Component, lazy, memo, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { conferenceCities } from "../meetings";
import "../conference-atlas.css";

const ConferenceMap = lazy(() => import("./ConferenceMap"));

// Only the geography needs a separate download. The city controls and meeting
// descriptions remain available even if the connection fails.
class MapBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    return this.state.failed
      ? <text x="500" y="352" textAnchor="middle">Map unavailable</text>
      : this.props.children;
  }
}

function ConferenceAtlas() {
  const [selected, select] = useState<typeof conferenceCities[number]>(conferenceCities[0]);
  const map = useRef<SVGSVGElement>(null);
  const [requested, setRequested] = useState(false);

  useEffect(() => {
    if (!map.current || !("IntersectionObserver" in window)) {
      setRequested(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setRequested(true);
        observer.disconnect();
      }
    }, { rootMargin: "660px" });
    observer.observe(map.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="atlas">
      <div className="cities" role="group" aria-label="Conference cities">
        {conferenceCities.map(city => (
          <button key={city.id} type="button" aria-controls="meeting-details"
            aria-pressed={city === selected} onClick={() => select(city)}>
            <span>{city.city}</span>
            <span>{city.years}</span>
          </button>
        ))}
      </div>
      <svg ref={map} className="us" viewBox="0 38 1000 628" width="1000" height="628" role="img"
        aria-label={`US conference locations in Washington, DC, Boston, San Francisco and New York City. Selected city is ${selected.city}.`}>
        {requested && (
          <MapBoundary>
            <Suspense fallback={null}>
              <ConferenceMap selectedCity={selected} onSelect={select} />
            </Suspense>
          </MapBoundary>
        )}
      </svg>
      <div className="meeting-details" id="meeting-details" aria-live="polite" aria-atomic="true">
        {conferenceCities.map(location => (
          <section key={location.id} className="meeting-entry" data-active={location === selected}>
            <h4 data-years={location.years}>{location.title}</h4>
            <p>{location.description}</p>
            <dl>
              {location.facts.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
            {"upcoming" in location && <p className="planned">{location.upcoming}</p>}
          </section>
        ))}
      </div>
    </div>
  );
}

export default memo(ConferenceAtlas);
