import Section from './Section';
import { calendar } from '../data/profile';

export default function Experience() {
  return (
    <Section id="calendar" title="Experience" intro="Work and study, most recent first">
      <ol className="border-t border-line">
        {[...calendar].reverse().map((stop) => (
          <li
            key={stop.venue}
            className="rise grid gap-x-8 gap-y-3 border-b border-line py-8 md:grid-cols-[200px_1fr_1.4fr]"
          >
            <p className="font-mono text-sm leading-7 text-secondary">
              {stop.period}
              {stop.current && <span className="ml-3 text-racing-light md:ml-0 md:block">Current</span>}
            </p>
            <div>
              <h3 className="text-xl leading-7">{stop.role}</h3>
              <p className="mt-1 text-secondary">{stop.venue}</p>
              <p className="text-secondary">{stop.city}</p>
              {stop.result && <p className="mt-2 font-mono text-sm">{stop.result}</p>}
            </div>
            <ul className="space-y-2 text-secondary">
              {stop.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
