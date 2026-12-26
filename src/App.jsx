import { useEffect, useState } from 'react';
import About from './components/About.jsx';
import Editor from './components/Editor.jsx';
import Featured from './components/Featured.jsx';
import Hero from './components/Hero.jsx';
import Stories from './components/Stories.jsx';
import Video from './components/Video.jsx';
import Writing from './components/Writing.jsx';
import { profile } from './data/profile.js';

function useHash() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const update = () => setHash(window.location.hash);
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);
  return hash;
}

export default function App({ stories }) {
  if (['#edit', '#add'].includes(useHash())) return <Editor published={stories} />;

  return (
    <>
      <Hero />
      <main>
        <Featured stories={stories} />
        <Stories stories={stories} />
        <Video />
        <Writing />
        <About />
      </main>
      <footer>
        <p>{profile.closing}</p>
        <nav aria-label="Contact">
          {profile.links.map(({ label, url }) => (
            <a key={url} href={url}>
              {label}
            </a>
          ))}
        </nav>
      </footer>
    </>
  );
}
