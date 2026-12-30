import { driver } from '../data/profile';

/** The race number, used as the site's mark. */
export default function RaceNumber() {
  return (
    <span
      aria-hidden="true"
      className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-racing font-display text-lg font-medium leading-none text-white"
    >
      {driver.number}
    </span>
  );
}
