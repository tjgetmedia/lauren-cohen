import { useState } from 'react';
import { TOPICS, readLink } from '../stories.js';

const today = () => new Date().toLocaleDateString('en-CA');
const blank = () => ({ url: '', title: '', topic: '', outlet: '', date: today() });

export default function StoryForm({ story, isRepeat, onDone, onCancel, onDelete }) {
  const [form, setForm] = useState(story || blank());
  const [error, setError] = useState('');
  const update = (change) => setForm({ ...form, ...change });

  // Pasting a link fills in what it can.
  const pasteLink = (url) => {
    const found = story ? null : readLink(url);
    update({ url, outlet: found?.outlet || form.outlet, date: found?.date || form.date });
  };

  const submit = (event) => {
    event.preventDefault();
    const link = readLink(form.url);
    if (!link) return setError('That link does not look right. Copy the full address, starting with https://');
    if (isRepeat(link.url)) return setError('That story is already in your list.');
    const outlet = form.outlet.replaceAll('|', ' ').trim();
    return onDone({ ...form, url: link.url, outlet, title: form.title.trim() });
  };

  return (
    <form className="form" onSubmit={submit}>
      <label>
        Story link
        <input type="url" required value={form.url} onChange={(e) => pasteLink(e.target.value)} />
      </label>
      <label>
        Headline
        <input required pattern=".*\S.*" value={form.title} onChange={(e) => update({ title: e.target.value })} />
      </label>
      <label>
        Topic
        <select required value={form.topic} onChange={(e) => update({ topic: e.target.value })}>
          <option value="">Choose one</option>
          {TOPICS.map((topic) => (
            <option key={topic}>{topic}</option>
          ))}
        </select>
      </label>
      <div className="pair">
        <label>
          Outlet
          <input required pattern=".*\S.*" value={form.outlet} onChange={(e) => update({ outlet: e.target.value })} />
        </label>
        <label>
          Date
          <input type="date" required={!story} value={form.date} onChange={(e) => update({ date: e.target.value })} />
        </label>
      </div>
      {error && <p role="alert">{error}</p>}
      <div className="actions">
        <button className="button">{story ? 'Done' : 'Add to my list'}</button>
        <button className="quiet" type="button" onClick={onCancel}>
          Cancel
        </button>
        {story && (
          <button className="quiet" type="button" onClick={onDelete}>
            Delete story
          </button>
        )}
      </div>
    </form>
  );
}
