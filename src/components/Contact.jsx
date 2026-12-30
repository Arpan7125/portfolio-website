import { useState } from 'react';
import Section from './Section';
import { channels, contactEmail } from '../data/profile';
import { validateMessage } from '../lib/validateMessage';

const inputClass =
  'mt-2 block w-full rounded-lg border border-line bg-raised px-3 py-2.5 text-base text-primary transition-colors hover:border-muted focus:border-primary focus:outline-none aria-invalid:border-racing-light';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [opened, setOpened] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const found = validateMessage(form);
    setErrors(found);
    setOpened(false);

    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    const subject = `Portfolio message from ${form.name.trim()}`;
    const body = `${form.message.trim()}\n\n${form.name.trim()}\n${form.email.trim()}\n`;
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  const field = (key) => ({
    id: key,
    name: key,
    value: form[key],
    onChange: (e) => {
      setForm((f) => ({ ...f, [key]: e.target.value }));
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    },
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? `${key}-error` : undefined,
    className: inputClass,
  });

  const error = (key) =>
    errors[key] && (
      <p id={`${key}-error`} className="mt-2 text-sm text-racing-light">
        {errors[key]}
      </p>
    );

  return (
    <Section id="radio" title="Contact" intro="Send me an email, or find me on LinkedIn and GitHub">
      <div className="grid gap-12 md:grid-cols-[1fr_1.2fr] md:gap-16">
        <ul className="self-start border-t border-line">
          {channels.map((c) => {
            const external = !c.href.startsWith('mailto:');
            return (
              <li key={c.label} className="border-b border-line">
                <a
                  href={c.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer noopener' : undefined}
                  className="block py-4 transition-colors hover:text-racing-light"
                >
                  <span className="block text-sm leading-5 text-muted">{c.label}</span>
                  <span className="mt-1 block break-words text-lg">{c.handle}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <form onSubmit={submit} noValidate className="space-y-5 rounded-xl bg-card p-5 sm:p-6">
          <div>
            <label htmlFor="name">Name</label>
            <input autoComplete="name" {...field('name')} />
            {error('name')}
          </div>
          <div>
            <label htmlFor="email">Email</label>
            <input type="email" autoComplete="email" {...field('email')} />
            {error('email')}
          </div>
          <div>
            <label htmlFor="message">Message</label>
            <textarea rows={5} {...field('message')} />
            {error('message')}
          </div>

          <button
            type="submit"
            className="h-12 w-full rounded-lg bg-racing px-5 font-medium text-white transition-[background-color,transform] hover:bg-racing-dark active:scale-[0.98]"
          >
            Write email
          </button>
          <p role="status" className="text-sm text-secondary">
            {opened
              ? `Your email app should now be open with the message ready to send. If not, write to ${contactEmail}.`
              : 'Opens your email app with the message filled in'}
          </p>
        </form>
      </div>
    </Section>
  );
}
