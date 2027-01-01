import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { featured, projects } from './data/profile';
import { wakeDemos } from './lib/wakeDemos';
import './index.css';

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Production HTML is pre-rendered (scripts/prerender.mjs), the dev server's is not.
if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}

// Not for pages opened in the background, and only once this page itself has loaded.
const wake = () => setTimeout(() => wakeDemos([...featured, ...projects]), 1000);
const whenSeen = () => {
  if (document.hidden) document.addEventListener('visibilitychange', wake, { once: true });
  else wake();
};
if (import.meta.env.PROD) {
  if (document.readyState === 'complete') whenSeen();
  else window.addEventListener('load', whenSeen, { once: true });
}
