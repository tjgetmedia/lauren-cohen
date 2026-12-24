import { useState } from 'react';
import { TOPICS, formatStory, readLink } from '../stories.js';

const today = () => new Date().toLocaleDateString('en-CA');
const blank = { link: '', title: '', topic: '', outlet: '', date: today(), featured: false };

// On username.github.io/repo, this is the GitHub page for editing the story list.
function editorUrl() {
  const { hostname, pathname } = window.location;
  if (!hostname.endsWith('.github.io')) return null;
  const repo = pathname.split('/')[1] || hostname;
  return `https://github.com/${hostname.split('.')[0]}/${repo}/edit/main/docs/stories.txt`;
}

export default function AddStory({ stories }) {
  const [form, setForm] = useState(blank);
  const [copied, setCopied] = useState('');
  const editor = editorUrl();
  const link = readLink(form.link);
  const line = link ? formatStory({ ...form, url: link.url }) : '';
  const repeat = link && stories.some((story) => story.url === link.url);

  const update = (change) => {
    setForm({ ...form, ...change });
    setCopied('');
  };

  const pasteLink = (text) => {
    const found = readLink(text);
    update({ link: text, outlet: found?.outlet || form.outlet, date: found?.date || form.date });
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!link) return;
    try {
      await navigator.clipboard.writeText(line);
      setCopied('yes');
      if (editor) window.open(editor, '_blank', 'noopener');
    } catch {
      setCopied('failed');
    }
  };

  return (
    <main className="add">
      <a href="#">Back to the site</a>
      <h1>Add a story</h1>
      <form onSubmit={submit}>
        <label>
          Story link
          <input type="url" required value={form.link} onChange={(e) => pasteLink(e.target.value)} />
        </label>
        {repeat && <p role="status">This story is already on the site.</p>}
        <label>
          Headline
          <input required value={form.title} onChange={(e) => update({ title: e.target.value })} />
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
            <input required value={form.outlet} onChange={(e) => update({ outlet: e.target.value })} />
          </label>
          <label>
            Date
            <input type="date" required value={form.date} onChange={(e) => update({ date: e.target.value })} />
          </label>
        </div>
        <label className="check">
          <input type="checkbox" checked={form.featured} onChange={(e) => update({ featured: e.target.checked })} />
          Feature it at the top of the site
        </label>
        <button className="button">{editor ? 'Copy and open my story list' : 'Copy story'}</button>
      </form>
      {copied && (
        <div className="next" role="status">
          {copied === 'yes' && <b>Copied. Now, in your story list on GitHub:</b>}
          {copied === 'failed' && <b>Copy the line below. Then, in your story list on GitHub:</b>}
          <ol>
            <li>Click just before the newest story, near the top.</li>
            <li>Paste, then press Enter so it sits on its own line.</li>
            <li>Press the green “Commit changes” button, twice.</li>
          </ol>
          <code>{line}</code>
          {editor && <a href={editor}>Open my story list</a>}
        </div>
      )}
    </main>
  );
}
