import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import App from '../src/App';
import { featured, projects, sections } from '../src/data/profile';
import { render as renderPage } from '../src/entry-server';
import { validateMessage } from '../src/lib/validateMessage';

afterEach(cleanup);

describe('page', () => {
  it('has a target for every navigation link', () => {
    const { container } = render(<App />);
    for (const { id } of [...sections, { id: 'hero' }, { id: 'radio' }]) {
      expect(container.querySelector(`section#${id}`), id).not.toBeNull();
    }
  });

  it('shows every project without interaction, in the pre-rendered HTML too', () => {
    const html = renderPage();
    render(<App />);
    for (const { name } of [...featured, ...projects]) {
      expect(screen.getByRole('heading', { name })).toBeTruthy();
      expect(html).toContain(name);
    }
  });
});

describe('hero', () => {
  it('shows a still image, and no motion control, where the 3D scene cannot run', () => {
    render(<App />); // jsdom has no WebGL
    expect(screen.getByAltText(/red formula car/i)).toBeTruthy();
    expect(screen.queryByRole('button', { name: /motion/i })).toBeNull();
    expect(renderPage()).toContain('media/night-lap.webp');
  });
});

describe('mobile menu', () => {
  it('opens, then closes on Escape and after choosing a section', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);
    const menu = () => container.querySelector('#mobile-menu');

    await user.click(screen.getByRole('button', { name: 'Menu' }));
    expect(menu()).not.toBeNull();
    await user.keyboard('{Escape}');
    expect(menu()).toBeNull();

    await user.click(screen.getByRole('button', { name: 'Menu' }));
    await user.click(within(menu()).getByRole('link', { name: 'Projects' }));
    expect(menu()).toBeNull();
  });
});

describe('contact form', () => {
  it('reports each problem and focuses the first one', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Write email' }));

    expect(screen.getByText('Enter your name')).toBeTruthy();
    expect(screen.getByText('Write a message')).toBeTruthy();
    expect(document.activeElement).toBe(screen.getByLabelText('Name'));

    await user.type(screen.getByLabelText('Name'), 'Asha');
    expect(screen.queryByText('Enter your name')).toBeNull();
  });

  it('checks the email address', () => {
    const valid = { name: 'Asha', email: 'asha@example.com', message: 'Hello' };
    expect(validateMessage(valid)).toEqual({});
    expect(validateMessage({ ...valid, email: 'asha@example' })).toHaveProperty('email');
    expect(validateMessage({ ...valid, message: '   ' })).toHaveProperty('message');
  });
});
