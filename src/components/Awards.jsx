import Section from './Section';
import { trophies } from '../data/profile';

export default function Awards() {
  return (
    <Section id="trophies" title="Awards and credentials">
      <ul className="border-t border-line">
        {trophies.map((t) => (
          <li
            key={t.title}
            className="rise grid gap-x-8 gap-y-1 border-b border-line py-6 md:grid-cols-[200px_1fr]"
          >
            <span className="font-mono text-sm leading-7 text-secondary">{t.year}</span>
            <div>
              <h3 className="text-xl leading-7">{t.title}</h3>
              <p className="mt-1 text-secondary">{t.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
