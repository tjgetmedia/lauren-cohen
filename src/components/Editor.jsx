import { useEffect, useState } from 'react';
import Connect from './Connect.jsx';
import StoryEditor from './StoryEditor.jsx';
import { loadFile, siteKey } from '../github.js';
import { formatStory } from '../stories.js';

// Lauren's private page at #edit. It opens straight away once this browser has the site key.
export default function Editor({ published }) {
  const [session, setSession] = useState(null);
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(Boolean(siteKey.get()));

  useEffect(() => {
    const key = siteKey.get();
    if (!key) return;
    loadFile(key)
      .then((file) => setSession({ key, file }))
      .catch((problem) => setError(problem.message))
      .finally(() => setChecking(false));
  }, []);

  if (checking) return <main className="editor">Opening your stories…</main>;
  if (session) {
    const signOut = () => {
      siteKey.set('');
      setSession(null);
      setError('');
    };
    return <StoryEditor siteKey={session.key} file={session.file} onSignOut={signOut} />;
  }
  return (
    <Connect
      error={error}
      onOpen={(key, file) => setSession({ key, file })}
      onPractice={() => setSession({ key: '', file: { text: published.map(formatStory).join('\n'), sha: '' } })}
    />
  );
}
