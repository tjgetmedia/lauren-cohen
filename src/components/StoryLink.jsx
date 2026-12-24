import { formatDate } from '../stories.js';

export default function StoryLink({ story, className = '' }) {
  return (
    <a className={`story ${className}`} href={story.url}>
      <span className="headline">{story.title}</span>
      <span className="meta">
        {story.outlet}
        {story.date && `, ${formatDate(story.date)}`}
      </span>
    </a>
  );
}
