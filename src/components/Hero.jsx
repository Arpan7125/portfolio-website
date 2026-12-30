import NightLap from './NightLap';

/** The headline sits in the night sky, with the 3D car on the road below it. */
export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[720px] md:h-[calc(100svh-56px)] md:max-h-[900px] md:min-h-[640px]"
    >
      <NightLap />
      <div className="pointer-events-none relative z-10 mx-auto max-w-6xl px-5 pt-10 sm:px-8 md:pt-16">
        <h1 className="max-w-[20ch] text-[40px] leading-[1.05] tracking-[-0.02em] md:text-[64px]">
          Arpan Mukherjee builds backends and ships them to the cloud
        </h1>
        <p className="mt-4 max-w-[34rem] text-lg leading-7 text-secondary md:text-xl md:leading-[30px]">
          MCA student at CHRIST University, graduating May 2027, who also builds LLM assistants
          that call real tools
        </p>
        <div className="pointer-events-auto mt-6 flex w-fit flex-wrap gap-3">
          <a
            href="#results"
            className="flex h-12 items-center rounded-lg bg-racing px-5 font-medium text-white transition-[background-color,transform] hover:bg-racing-dark active:scale-[0.98]"
          >
            See projects
          </a>
          <a
            href="#radio"
            className="flex h-12 items-center rounded-lg bg-raised px-5 font-medium text-white transition-[background-color,transform] hover:bg-primary hover:text-ink active:scale-[0.98]"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
