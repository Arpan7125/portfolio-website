import { useEffect, useRef, useState } from 'react';
import { driver } from '../data/profile';

function canAnimate() {
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches !== false) return false;
  if (navigator.connection?.saveData) return false;
  return Boolean(window.WebGL2RenderingContext);
}

/**
 * The hero's 3D car. A still image of the same scene shows first, and stays if
 * the visitor prefers reduced motion, is saving data, or has no WebGL.
 */
export default function NightLap() {
  const holder = useRef(null);
  const scene = useRef(null);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!canAnimate()) return undefined;
    let cancelled = false;

    // Three.js is most of the page's weight, so it loads after the content.
    Promise.all([
      import('../three/raceScene'),
      document.fonts?.load('600 210px "Barlow Semi Condensed"'),
    ])
      .then(([{ createRaceScene }]) => {
        if (cancelled) return;
        scene.current = createRaceScene(holder.current, {
          number: String(driver.number),
          onReady: () => setReady(true),
        });
      })
      .catch((error) => console.warn('The 3D scene could not start; showing the still image.', error));

    return () => {
      cancelled = true;
      scene.current?.dispose();
      scene.current = null;
      setReady(false);
    };
  }, []);

  const toggle = () => {
    scene.current?.setPaused(!paused);
    setPaused(!paused);
  };

  return (
    <>
      <div className="absolute inset-0 overflow-hidden">
        <picture>
          <source media="(max-width: 767px)" srcSet="media/night-lap-phone.webp" />
          <img
            src="media/night-lap.webp"
            alt={`A red formula car, number ${driver.number}, at speed on a dark circuit`}
            width="1600"
            height="900"
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
        </picture>
        <div
          ref={holder}
          aria-hidden="true"
          className={`absolute inset-0 transition-opacity duration-700 ${ready ? '' : 'opacity-0'}`}
        />
        {/* Keeps the passing lights from running through the text. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_bottom,var(--color-asphalt)_40%,transparent_62%)] md:bg-[radial-gradient(ellipse_62%_64%_at_18%_22%,var(--color-asphalt)_55%,transparent)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 -bottom-px h-32 bg-linear-to-t from-asphalt to-transparent"
        />
      </div>
      {ready && (
        <button
          type="button"
          onClick={toggle}
          className="absolute bottom-6 left-5 z-10 flex h-10 items-center rounded-lg bg-raised px-4 text-[15px] font-medium transition-colors hover:bg-primary hover:text-ink sm:left-8"
        >
          {paused ? 'Play motion' : 'Pause motion'}
        </button>
      )}
    </>
  );
}
