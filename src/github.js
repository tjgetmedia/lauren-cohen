// Reads and saves stories.txt through GitHub. The site key stays in this browser and is only sent to GitHub.
import { branch, repo, storiesPath } from './data/site.js';

const FILE_URL = `https://api.github.com/repos/${repo}/contents/${storiesPath}`;
const KEY_NAME = 'lauren-site-key';

export const siteKey = {
  get() {
    try {
      return localStorage.getItem(KEY_NAME) || '';
    } catch {
      return '';
    }
  },
  set(key) {
    try {
      if (key) localStorage.setItem(KEY_NAME, key);
      else localStorage.removeItem(KEY_NAME);
    } catch {
      // Storage is blocked: the key works until the page closes.
    }
  },
};

async function request(key, url, options) {
  let response;
  try {
    response = await fetch(url, {
      ...options,
      cache: 'no-store',
      headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${key}` },
    });
  } catch {
    throw new Error('Could not reach GitHub. Check your internet connection and try again.');
  }
  if (response.ok) return response.json();
  if ([401, 403, 404].includes(response.status)) {
    throw new Error('GitHub did not accept the site key. It may be mistyped or expired. Ask TJ for a new one.');
  }
  if ([409, 422].includes(response.status)) {
    throw new Error('The story list was changed somewhere else. Reload this page and make your changes again.');
  }
  throw new Error('GitHub had a problem. Wait a minute and try again.');
}

export async function loadFile(key) {
  const { content, sha } = await request(key, `${FILE_URL}?ref=${branch}`);
  const bytes = Uint8Array.from(atob(content.replace(/\s/g, '')), (char) => char.charCodeAt(0));
  return { text: new TextDecoder().decode(bytes), sha };
}

// Returns the new version id, which the next save needs.
export async function saveFile(key, text, sha) {
  const bytes = new TextEncoder().encode(text);
  const content = btoa(Array.from(bytes, (byte) => String.fromCharCode(byte)).join(''));
  const body = JSON.stringify({ message: 'Update stories', content, sha, branch });
  const result = await request(key, FILE_URL, { method: 'PUT', body });
  return result.content.sha;
}
