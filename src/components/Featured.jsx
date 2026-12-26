import StoryLink from './StoryLink.jsx';
import { pickHighlights } from '../stories.js';

export default function Featured({ stories }) {
  return (
    <section aria-label="Featured stories" className="featured">
      {pickHighlights(stories).map((story, i) => (
        <StoryLink key={story.url} story={story} className={i === 0 ? 'lead' : ''} />
      ))}
    </section>
  );
}
