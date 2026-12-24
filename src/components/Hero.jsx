import { profile } from '../data/profile.js';

const sections = ['Stories', 'Video', 'Writing', 'About'];

export default function Hero() {
  return (
    <header className="hero">
      <div className="hero-text">
        <nav aria-label="Main">
          {sections.map((name) => (
            <a key={name} href={`#${name.toLowerCase()}`}>
              {name}
            </a>
          ))}
        </nav>
        <div>
          <h1>{profile.name}</h1>
          <p>{profile.intro}</p>
          <a className="button" href={profile.resumeUrl}>
            Résumé (PDF)
          </a>
        </div>
      </div>
      <img src="./portrait.jpg" alt={`${profile.name} smiling in front of a stone wall`} />
    </header>
  );
}
