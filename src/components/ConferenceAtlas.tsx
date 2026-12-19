import { memo, useState } from "react";
import { geoAlbersUsa, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import usAtlasData from "us-atlas/states-10m.json";
import "../conference-atlas.css";

const conferenceCities = [
  {
    id: "washington",
    city: "Washington, DC",
    coordinates: [-77.0369, 38.9072] as [number, number],
    years: "2023 and 2025",
    upcoming: "2027 · In planning",
    title: "LMNOP national conferences",
    description: "The 2025 national conference brought laboratory managers and institute partners together for a week.",
    facts: [
      ["2025 participation", "60 laboratory managers and approximately 20 institute partners"],
      ["My role", "I worked with speakers and institute partners on the agenda and coordinated logistics at the venue."],
    ],
  },
  {
    id: "boston",
    city: "Boston",
    coordinates: [-71.0589, 42.3601] as [number, number],
    years: "2024",
    title: "Regional LMNOP conference",
    description: "Laboratory managers spent a day comparing how they run their labs.",
    facts: [
      ["My role", "I helped plan the regional meeting with laboratory managers and institute partners."],
    ],
  },
  {
    id: "san-francisco",
    city: "San Francisco",
    coordinates: [-122.4194, 37.7749] as [number, number],
    years: "2026",
    title: "San Francisco regional meeting",
    description: "A one-day program for laboratory managers from Northern California, Oregon, and Washington, combining peer discussion with procurement and science operations sessions.",
    facts: [
      ["Date and venue", "April 21, 2026 · UCSF Mission Bay, William J. Rutter Center"],
      ["Peer sessions", "Lab communication, sustainability, AI, and tools for inventory and organization"],
      ["My role", "I helped plan the meeting and co-facilitated the Science Operations Managers panel with Robin Wray."],
    ],
  },
  {
    id: "new-york",
    city: "New York City",
    coordinates: [-74.006, 40.7128] as [number, number],
    years: "2026",
    title: "New York regional meeting",
    description: "A one-day program for laboratory managers from New York, New Jersey, Pennsylvania, and Connecticut, with peer exchange, procurement guidance, and a research seminar.",
    facts: [
      ["Date and venue", "May 19, 2026 · The Rockefeller University, Welch Hall"],
      ["Peer sessions", "Goal setting, performance assessment, onboarding and offboarding, AI, and budgeting"],
      ["My role", "I helped plan the meeting and co-facilitated the Science Operations Managers panel with Robin Wray."],
    ],
  },
] as const;

const topology = usAtlasData as unknown as Topology<{ states: GeometryCollection }>;
const states = feature(topology, topology.objects.states);
const projection = geoAlbersUsa().fitExtent([[30, 80], [970, 630]], states);
const path = geoPath(projection);

// Geography is static: selection and parent rerenders never regenerate state paths.
const statePaths = states.features.flatMap((state, index) => {
  const d = path(state);
  return d ? [{ id: String(state.id ?? index), d }] : [];
});
const locations = conferenceCities.map((city) => {
  const point = projection(city.coordinates);
  if (!point) throw new Error(`Conference location is outside the atlas: ${city.city}`);
  return { ...city, upcoming: "upcoming" in city ? city.upcoming : undefined, x: point[0], y: point[1] };
});

const StateBoundaries = memo(function StateBoundaries() {
  return (
    <g className="states">
      {statePaths.map((state) => <path key={state.id} d={state.d} />)}
    </g>
  );
});

function ConferenceAtlas() {
  const [location, select] = useState(locations[0]);

  return (
    <div className="atlas">
      <div className="cities" role="group" aria-label="Conference cities">
        {locations.map(city => (
          <button key={city.id} type="button" aria-controls="meeting-details"
            aria-pressed={city.id === location.id} onClick={() => select(city)}>
            {city.city}
          </button>
        ))}
      </div>
      <svg className="us" viewBox="0 50 1000 610" width="1000" height="610" role="img"
        aria-label={`US conference locations in Washington, DC, Boston, San Francisco and New York City. Highlighted city is ${location.city}.`}>
        <StateBoundaries />
        {locations.map(city => (
          <circle key={city.id} cx={city.x} cy={city.y} r={city === location ? 13 : 8}
            className={city === location ? "selected" : "pin"} />
        ))}
        <circle className="ring" cx={location.x} cy={location.y} r="25" />
      </svg>
      <div id="meeting-details" aria-live="polite" aria-atomic="true">
        <p className="years">{location.city} · {location.years}</p>
        <h4>{location.title}</h4>
        <p>{location.description}</p>
        <dl>
          {location.facts.map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
        {location.upcoming && <p className="planned">{location.upcoming}</p>}
      </div>
    </div>
  );
}

export default memo(ConferenceAtlas);
