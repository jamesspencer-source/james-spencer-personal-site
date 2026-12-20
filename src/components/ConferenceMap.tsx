import { memo } from "react";
import { geoAlbersUsa, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import usAtlasData from "us-atlas/states-10m.json";
import { conferenceCities } from "../meetings";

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
  return { city, x: point[0], y: point[1] };
});

const StateBoundaries = memo(function StateBoundaries() {
  return (
    <g className="states">
      {statePaths.map((state) => <path key={state.id} d={state.d} />)}
    </g>
  );
});

type City = typeof conferenceCities[number];

export default function ConferenceMap({ selectedCity, onSelect }: {
  selectedCity: City;
  onSelect: (city: City) => void;
}) {
  const selected = locations.find(location => location.city.id === selectedCity.id)!;
  const [x, y] = selectedCity.callout;
  const left = selectedCity.id !== "san-francisco";

  return (
    <>
      <StateBoundaries />
      <path className="leader" d={`M${selected.x} ${selected.y} L${x} ${y} h${left ? -35 : 35}`} />
      <circle className="ring" cx={selected.x} cy={selected.y} r="25" />
      {/* The labeled buttons above provide the same actions and keyboard focus.
          These pointer shortcuts share their selection, without extra tab stops. */}
      {locations.map(({ city, x, y }) => (
        <g key={city.id} className="map-point" onClick={() => onSelect(city)}>
          <title>{city.city}</title>
          <circle cx={x} cy={y} r="28" fill="transparent" />
          <circle cx={x} cy={y} r={city === selectedCity ? 13 : 9}
            className={city === selectedCity ? "selected" : "pin"} />
        </g>
      ))}
      <text x={x + (left ? -46 : 46)} y={y + 11} textAnchor={left ? "end" : "start"}>{selectedCity.city}</text>
    </>
  );
}
