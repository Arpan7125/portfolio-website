import Section from './Section';
import { compounds, standings, techInventory } from '../data/profile';

/* Real tyre markings: red soft, yellow medium, white hard. */
const RING = { soft: '#e8002d', medium: '#e3b505', hard: '#ececea' };

function Tyre({ compound }) {
  return (
    <svg viewBox="0 0 16 16" className="roll h-4 w-4 shrink-0" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" fill="none" stroke={RING[compound]} strokeWidth="2.5" strokeDasharray="15.4 5" />
    </svg>
  );
}

export default function Skills() {
  return (
    <Section id="garage" title="Skills" intro="Where I am strongest, in order">
      <ol id="standings" className="border-t border-line">
        {standings.map((row, i) => (
          <li
            key={row.area}
            className="rise grid grid-cols-[32px_1fr] items-baseline gap-x-4 border-b border-line py-4 md:grid-cols-[32px_300px_1fr]"
          >
            <span className="font-mono text-sm text-muted">{i + 1}</span>
            <h3 className="text-2xl leading-8">{row.area}</h3>
            <p className="col-start-2 text-secondary md:col-start-3">{row.tech.join(', ')}</p>
          </li>
        ))}
      </ol>

      <div className="mt-16 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
        <h3 className="text-2xl leading-8">Full toolbox</h3>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-secondary">
          {Object.entries(compounds).map(([key, c]) => (
            <li key={key} className="flex items-center gap-2">
              <Tyre compound={key} />
              {c.name}, {c.meaning}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {techInventory.map((group) => (
          <div key={group.bay}>
            <h4 className="flex items-center gap-2 font-medium">
              <Tyre compound={group.compound} />
              {group.bay}
              <span className="sr-only">({compounds[group.compound].meaning})</span>
            </h4>
            <p className="mt-2 text-secondary">{group.items.join(', ')}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
