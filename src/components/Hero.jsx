import { driver } from '../data/profile';
import NightLap from './NightLap';

const [first, last] = driver.name.split(' ');

/** The headline sits in the night sky, with the 3D car on the road below it. */
export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[720px] md:h-[calc(100svh-56px)] md:max-h-[900px] md:min-h-[640px]"
    >
      <NightLap />
      <div className="pointer-events-none relative z-10 mx-auto max-w-6xl px-5 pt-10 sm:px-8 md:pt-16">
        <h1 className="text-[56px] leading-[0.95] tracking-[-0.025em] md:text-[104px]">
          <span className="swing headlight block w-fit">{first}</span>{' '}
          <span className="swing headlight block w-fit [--delay:90ms]">{last}</span>
        </h1>
        <p className="swing mt-5 text-2xl leading-8 font-medium text-primary [--delay:180ms] md:text-[32px] md:leading-10">
          Backend and cloud engineer
        </p>
        <p className="swing mt-3 max-w-[31rem] text-lg leading-7 text-secondary [--delay:250ms]">
          I build APIs, cloud pipelines and LLM assistants that call real tools. MCA student at
          CHRIST University, graduating May 2027.
        </p>
        <div className="swing pointer-events-auto mt-6 [--delay:320ms] flex w-fit flex-wrap gap-3">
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
