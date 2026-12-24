import { useState } from 'react';
import StoryLink from './StoryLink.jsx';
import { TOPICS, searchable } from '../stories.js';

const PAGE = 10;
const outletOf = (story) => story.outlet.split(', via ')[0];

function Select({ label, options, value, onChange }) {
  return (
    <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">{label}</option>
      {options.map((option) => (
        <option key={option}>{option}</option>
      ))}
    </select>
  );
}

export default function Stories({ stories }) {
  const [filters, setFilters] = useState({ query: '', topic: '', outlet: '' });
  const [limit, setLimit] = useState(PAGE);
  const outlets = [...new Set(stories.map(outletOf))].sort();

  const update = (change) => {
    setFilters({ ...filters, ...change });
    setLimit(PAGE);
  };

  const query = searchable(filters.query.trim());
  const matches = stories.filter(
    (story) =>
      (!filters.topic || story.topic === filters.topic) &&
      (!filters.outlet || outletOf(story) === filters.outlet) &&
      searchable(story.title).includes(query),
  );

  return (
    <section id="stories">
      <h2>Stories</h2>
      <div className="filters">
        <input
          type="search"
          aria-label="Search headlines"
          placeholder="Search headlines"
          value={filters.query}
          onChange={(e) => update({ query: e.target.value })}
        />
        <Select label="All topics" options={TOPICS} value={filters.topic} onChange={(topic) => update({ topic })} />
        <Select label="All outlets" options={outlets} value={filters.outlet} onChange={(outlet) => update({ outlet })} />
      </div>
      <p className="meta" role="status">
        {matches.length === 0
          ? 'No stories match. Try another word or clear the filters.'
          : `${matches.length} ${matches.length === 1 ? 'story' : 'stories'}`}
      </p>
      <ul className="story-list">
        {matches.slice(0, limit).map((story) => (
          <li key={story.url + story.title}>
            <StoryLink story={story} />
          </li>
        ))}
      </ul>
      {matches.length > limit && (
        <button className="button" type="button" onClick={() => setLimit(limit + PAGE * 2)}>
          Show more
        </button>
      )}
    </section>
  );
}
