import { useRef } from 'react';

const MAX_DEGREES = 7;

/** Leans its content towards a mouse pointer, with a light that follows it. */
export default function Tilt({ className = '', children }) {
  const ref = useRef(null);

  const lean = (event) => {
    if (event.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = ref.current.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    const { style, dataset } = ref.current;
    dataset.active = '';
    style.setProperty('--tilt-x', `${(0.5 - y) * MAX_DEGREES}deg`);
    style.setProperty('--tilt-y', `${(x - 0.5) * MAX_DEGREES}deg`);
    style.setProperty('--light-x', `${x * 100}%`);
    style.setProperty('--light-y', `${y * 100}%`);
  };

  const settle = () => {
    delete ref.current.dataset.active;
    ref.current.style.removeProperty('--tilt-x');
    ref.current.style.removeProperty('--tilt-y');
  };

  return (
    <div ref={ref} className={`tilt ${className}`} onPointerMove={lean} onPointerLeave={settle}>
      <div className="tilt-face">{children}</div>
    </div>
  );
}
