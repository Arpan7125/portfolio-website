/** Shared section frame: one width, one rhythm, one heading style. */
export default function Section({ id, title, intro, children }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24"
    >
      <h2 id={`${id}-title`} className="rise text-4xl leading-[1.1] tracking-[-0.01em]">
        {title}
      </h2>
      {intro && <p className="rise mt-3 max-w-xl text-secondary">{intro}</p>}
      <div className="mt-8 md:mt-12">{children}</div>
    </section>
  );
}
