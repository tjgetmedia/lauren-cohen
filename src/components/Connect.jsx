import { useState } from 'react';
import { loadFile, siteKey } from '../github.js';

// Shown the first time in each browser.
export default function Connect({ onOpen, onPractice, error: firstError }) {
  const [key, setKey] = useState('');
  const [error, setError] = useState(firstError);
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    try {
      const file = await loadFile(key.trim());
      siteKey.set(key.trim());
      onOpen(key.trim(), file);
    } catch (problem) {
      setError(problem.message);
      setBusy(false);
    }
  };

  return (
    <main className="editor">
      <a href="#">Back to the site</a>
      <h1>Edit your stories</h1>
      <p>Paste your site key to start. This browser will remember it, so only do this on your own computer or phone.</p>
      <form className="form" onSubmit={submit}>
        <label>
          Site key
          <input type="password" autoComplete="off" required value={key} onChange={(e) => setKey(e.target.value)} />
        </label>
        {error && <p role="alert">{error}</p>}
        <div className="actions">
          <button className="button" disabled={busy}>
            {busy ? 'Checking…' : 'Start editing'}
          </button>
          <button className="quiet" type="button" onClick={onPractice}>
            Try it without saving
          </button>
        </div>
      </form>
    </main>
  );
}
