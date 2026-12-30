/**
 * One photo does the work. The headline sits on its overcast sky, and the
 * tarmac in the foreground runs into the asphalt of the page below.
 */
export default function Hero() {
  return (
    <section id="hero" className="bg-sky text-ink">
      <div className="relative z-10 mx-auto max-w-6xl px-5 pt-12 sm:px-8 md:pt-16">
        <h1 className="max-w-[20ch] text-[40px] leading-[1.05] tracking-[-0.02em] md:text-[64px]">
          Arpan Mukherjee builds backends and ships them to the cloud
        </h1>
        <p className="mt-4 max-w-[34rem] text-lg leading-7 text-ink/80 md:text-xl md:leading-[30px]">
          MCA student at CHRIST University, graduating May 2027, who also builds LLM assistants
          that call real tools
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="#results"
            className="flex h-12 items-center rounded-lg bg-racing px-5 font-medium text-white transition-[background-color,transform] hover:bg-racing-dark focus-visible:outline-ink active:scale-[0.98]"
          >
            See projects
          </a>
          <a
            href="#radio"
            className="flex h-12 items-center rounded-lg bg-ink px-5 font-medium text-white transition-[background-color,transform] hover:bg-raised focus-visible:outline-ink active:scale-[0.98]"
          >
            Get in touch
          </a>
        </div>
      </div>

      <div className="relative -mt-14 h-[440px] md:-mt-[7vw] md:h-[min(56vw,820px)]">
        <picture>
          <source
            media="(max-width: 480px)"
            srcSet="media/hero-circuit-phone.webp"
            width="800"
            height="720"
          />
          <img
            src="media/hero-circuit.webp"
            alt="Formula cars rounding a bend on a street circuit under an overcast sky, with a city skyline behind"
            width="1600"
            height="900"
            fetchPriority="high"
            className="h-full w-full object-cover object-[32%_0] saturate-[0.8]"
          />
        </picture>
        <div
          aria-hidden="true"
          className="absolute inset-x-0 -bottom-px top-0 bg-[linear-gradient(to_bottom,var(--color-sky),transparent_14%,transparent_72%,var(--color-asphalt))]"
        />
      </div>
    </section>
  );
}
