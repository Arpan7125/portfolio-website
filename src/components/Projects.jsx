import Section from './Section';
import Tilt from './Tilt';
import { featured, formatDate, projects } from '../data/profile';

function Links({ project }) {
  if (!project.github) return <span className="text-sm leading-6 text-muted">Code not public</span>;

  return [
    ['Live', project.live],
    ['Download', project.download],
    ['Code', project.github],
  ]
    .filter(([, href]) => href)
    .map(([label, href]) => (
      <a
        key={label}
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        aria-label={`${project.name}: ${label}`}
        className="flex h-10 items-center rounded-lg bg-raised px-4 text-[15px] font-medium transition-colors hover:bg-primary hover:text-ink"
      >
        {label}
      </a>
    ));
}

/** With an image: picture beside text. Without: title beside text. */
function Featured({ project }) {
  const { name, subtitle, blurb, stack, updated, image } = project;

  const title = (
    <div>
      <h3 className="text-[28px] leading-8">{name}</h3>
      <p className="mt-1 text-secondary">{subtitle}</p>
    </div>
  );

  return (
    <li
      className={`grid gap-x-12 gap-y-6 md:grid-cols-[1.3fr_1fr] ${
        image ? 'items-center' : ''
      }`}
    >
      {image ? (
        <Tilt className="depth">
          <img
            src={image.src}
            alt={image.alt}
            width="1280"
            height="800"
            loading="lazy"
            className="h-auto w-full rounded-xl"
          />
        </Tilt>
      ) : (
        title
      )}
      <div className="rise">
        {image && <div className="mb-4">{title}</div>}
        <p>{blurb}</p>
        <p className="mt-4 font-mono text-sm leading-5 text-muted">{stack.join(', ')}</p>
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <Links project={project} />
          <span className="ml-2 text-sm text-muted">Updated {formatDate(updated)}</span>
        </div>
      </div>
    </li>
  );
}

export default function Projects() {
  return (
    <Section id="results" title="Projects">
      <ul className="space-y-16">
        {featured.map((p) => (
          <Featured key={p.name} project={p} />
        ))}
      </ul>

      <h3 className="mt-20 text-2xl leading-8">More projects</h3>
      <ul className="mt-6 border-t border-line">
        {projects.map((p) => (
          <li
            key={p.name}
            className="rise grid gap-x-8 gap-y-3 border-b border-line py-5 md:grid-cols-[1fr_1.6fr_184px]"
          >
            <div>
              <h4 className="text-lg font-medium leading-6">{p.name}</h4>
              <p className="text-[15px] text-muted">{p.subtitle}</p>
            </div>
            <p className="max-w-[64ch] text-[15px] text-secondary">{p.blurb}</p>
            <div className="flex items-start gap-2 md:justify-end">
              <Links project={p} />
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
