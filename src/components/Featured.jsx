import StoryLink from './StoryLink.jsx';

export default function Featured({ stories }) {
  const featured = stories.filter((story) => story.featured).slice(0, 5);
  return (
    <section aria-label="Featured stories" className="featured">
      {featured.map((story, i) => (
        <StoryLink key={story.url} story={story} className={i === 0 ? 'lead' : ''} />
      ))}
    </section>
  );
}
