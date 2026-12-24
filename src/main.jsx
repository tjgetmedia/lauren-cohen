import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/jost';
import '@fontsource-variable/newsreader';
import App from './App.jsx';
import { parseStories } from './stories.js';
import './styles.css';

const stories = await fetch('./stories.txt', { cache: 'no-cache' })
  .then((response) => (response.ok ? response.text() : ''))
  .then(parseStories)
  .catch(() => []);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App stories={stories} />
  </StrictMode>,
);
