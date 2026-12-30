import Section from './Section';
import { driver, engineerNotes } from '../data/profile';

export default function About() {
  return (
    <Section id="driver" title="About">
      <div className="grid gap-10 md:grid-cols-[280px_1fr] md:gap-16">
        <div>
          <img
            src={driver.photo}
            alt={driver.name}
            width="512"
            height="512"
            loading="lazy"
            className="depth aspect-square w-full max-w-[280px] rounded-xl object-cover"
          />
          <dl className="mt-6 space-y-4">
            {driver.now.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm leading-5 text-muted">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="grid content-start gap-x-12 gap-y-8 lg:grid-cols-2">
          {engineerNotes.map((note) => (
            <div key={note.title} className="rise">
              <h3 className="text-2xl leading-8">{note.title}</h3>
              <p className="mt-2 max-w-[60ch] text-secondary">{note.text}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
