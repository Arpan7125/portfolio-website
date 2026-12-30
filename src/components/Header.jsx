import { useState } from 'react';
import RaceNumber from './RaceNumber';
import { driver, sections } from '../data/profile';

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header
      className="sticky top-0 z-40 border-b border-line bg-asphalt"
      onKeyDown={(e) => e.key === 'Escape' && close()}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#hero" onClick={close} className="flex items-center gap-3 font-medium">
          <RaceNumber />
          {driver.name}
        </a>

        <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="text-[15px] text-secondary transition-colors hover:text-primary"
            >
              {s.label}
            </a>
          ))}
          <a
            href="#radio"
            className="flex h-9 items-center rounded-lg bg-raised px-4 text-[15px] font-medium transition-colors hover:bg-primary hover:text-ink"
          >
            Contact
          </a>
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
          className="flex h-10 items-center rounded-lg bg-raised px-4 text-[15px] font-medium md:hidden"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      <div aria-hidden="true" className="lap absolute inset-x-0 -bottom-px h-0.5 bg-racing" />

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="absolute inset-x-0 top-full border-b border-line bg-asphalt px-5 py-2 md:hidden"
        >
          {[...sections, { id: 'radio', label: 'Contact' }].map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={close}
              className="flex h-12 items-center text-lg"
            >
              {s.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
