import { useEffect, useState } from 'react';
import StoryForm from './StoryForm.jsx';
import { saveFile } from '../github.js';
import { MAX_HIGHLIGHTS, formatDate, formatStory, parseLine, pickHighlights, searchable } from '../stories.js';

const PAGE = 15;

// Every line of the file is kept, so notes and hand-typed lines survive a save.
const readLines = (text) => text.split(/\r?\n/).map((line, id) => ({ id, line, story: parseLine(line) }));
const writeLines = (lines) => lines.map(({ line, story }) => (story ? formatStory(story) : line)).join('\n');

function Item({ story, main, children }) {
  return (
    <div className={main ? 'item main' : 'item'}>
      <div>
        <span className="headline">{story.title}</span>
        <span className="meta">
          {main && 'Main story. '}
          {story.outlet}
          {story.date && `, ${formatDate(story.date)}`}
        </span>
      </div>
      <div className="actions">{children}</div>
    </div>
  );
}

export default function StoryEditor({ siteKey, file, onSignOut }) {
  const [lines, setLines] = useState(() => readLines(file.text));
  const [saved, setSaved] = useState(() => ({ text: writeLines(readLines(file.text)), sha: file.sha }));
  const [open, setOpen] = useState(null); // 'new', or the id of the story being edited
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(PAGE);
  const [status, setStatus] = useState({ busy: false, message: '' });

  const text = writeLines(lines);
  const changed = text !== saved.text;
  const entries = lines.filter((entry) => entry.story);
  const highlights = pickHighlights(entries.map((entry) => entry.story));
  const highlighted = highlights.map((story) => entries.find((entry) => entry.story === story));
  const full = highlights.length >= MAX_HIGHLIGHTS;
  const matches = entries.filter(({ story }) => searchable(story.title).includes(searchable(query.trim())));

  useEffect(() => {
    if (!changed) return undefined;
    const warn = (event) => event.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [changed]);

  const change = (next) => {
    setLines(next);
    setOpen(null);
    setStatus({ busy: false, message: '' });
  };
  const updateStories = (fieldsFor) =>
    change(lines.map((entry) => (entry.story ? { ...entry, story: { ...entry.story, ...fieldsFor(entry.id) } } : entry)));
  const updateStory = (id, fields) => updateStories((other) => (other === id ? fields : {}));

  // New stories go above the first story that is the same age or older.
  const addStory = (story) => {
    const found = lines.findIndex((entry) => entry.story?.date && entry.story.date <= story.date);
    const at = found === -1 ? lines.length : found;
    const entry = { id: Math.max(-1, ...lines.map(({ id }) => id)) + 1, line: '', story };
    change([...lines.slice(0, at), entry, ...lines.slice(at)]);
  };

  const isRepeat = (id) => (url) => entries.some((entry) => entry.id !== id && entry.story.url === url);

  const save = async () => {
    setStatus({ busy: true, message: 'Saving…' });
    try {
      const sha = await saveFile(siteKey, text, saved.sha);
      setSaved({ text, sha });
      setStatus({ busy: false, message: 'Saved! Your site will update in a minute or two.' });
    } catch (problem) {
      setStatus({ busy: false, message: problem.message });
    }
  };

  return (
    <main className="editor">
      <header>
        <a href="#">Back to the site</a>
        <button className="quiet" type="button" onClick={onSignOut}>
          {siteKey ? 'Sign out' : 'Stop practicing'}
        </button>
      </header>
      <h1>Edit your stories</h1>
      {!siteKey && <p>You’re practicing. Try anything you like, nothing will be saved.</p>}

      {/* Nothing can change while a save is on its way. */}
      <fieldset disabled={status.busy}>
        <h2>Highlights</h2>
        <p className="meta">These lead your site. You can have up to {MAX_HIGHLIGHTS}. The main story gets the big spot.</p>
        {highlighted.map(({ id, story }, i) => (
          <Item key={id} story={story} main={i === 0}>
            {i > 0 && (
              <button className="quiet" type="button" onClick={() => updateStories((other) => ({ main: other === id }))}>
                Make main
              </button>
            )}
            <button className="quiet" type="button" onClick={() => updateStory(id, { highlight: false, main: false })}>
              Remove
            </button>
          </Item>
        ))}

        <h2>All stories</h2>
        <p className="meta">
          {full
            ? 'Your highlights are full. Remove one above to highlight another.'
            : 'Press Highlight to add a story to the top of your site.'}
        </p>
        {open === 'new' ? (
          <StoryForm isRepeat={isRepeat()} onDone={addStory} onCancel={() => setOpen(null)} />
        ) : (
          <button className="button" type="button" onClick={() => setOpen('new')}>
            Add a story
          </button>
        )}
        <input
          className="search"
          type="search"
          aria-label="Search your stories"
          placeholder="Search your stories"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setLimit(PAGE);
          }}
        />
        {matches.length === 0 && <p>No stories match.</p>}
        {matches.slice(0, limit).map(({ id, story }) =>
          open === id ? (
            <StoryForm
              key={id}
              story={story}
              isRepeat={isRepeat(id)}
              onDone={(fields) => updateStory(id, fields)}
              onCancel={() => setOpen(null)}
              onDelete={() => change(lines.filter((entry) => entry.id !== id))}
            />
          ) : (
            <Item key={id} story={story}>
              <button
                className="quiet"
                type="button"
                disabled={full || highlights.includes(story)}
                onClick={() => updateStory(id, { highlight: true })}
              >
                {highlights.includes(story) ? 'Highlighted' : 'Highlight'}
              </button>
              <button className="quiet" type="button" onClick={() => setOpen(id)}>
                Edit
              </button>
            </Item>
          ),
        )}
        {matches.length > limit && (
          <button className="quiet" type="button" onClick={() => setLimit(limit + PAGE * 2)}>
            Show more
          </button>
        )}
      </fieldset>

      {(changed || status.message) && (
        <div className="save">
          <span role="status">
            {status.message || (siteKey ? 'You have unsaved changes.' : 'Practice changes. These won’t be saved.')}
          </span>
          {changed && !status.busy && (
            <button className="quiet" type="button" onClick={() => change(readLines(saved.text))}>
              Undo all
            </button>
          )}
          {changed && siteKey && (
            <button className="button" type="button" disabled={status.busy} onClick={save}>
              Save to my site
            </button>
          )}
        </div>
      )}
    </main>
  );
}
