import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { TOPICS, formatStory, parseStories, pickHighlights, readLink } from './stories.js';

test('every line in stories.txt is a complete story', () => {
  const text = fs.readFileSync(new URL('../docs/stories.txt', import.meta.url), 'utf8');
  const lines = text.split('\n').filter((line) => line.trim() && !line.startsWith('#'));
  const stories = parseStories(text);
  assert.equal(stories.length, lines.length);
  for (const { title, topic, outlet } of stories) assert.ok(outlet && TOPICS.includes(topic), title);
});

test('a line with a mistake is skipped and the rest still show', () => {
  const good = '* 2026-12-24 | Signal Akron | Community | Good | https://a.org/';
  assert.deepEqual(parseStories(`# note\noops\n${good}\r\n`).map((s) => [s.title, s.highlight]), [['Good', true]]);
});

test('a pasted link gives a line that reads back the same', () => {
  const link = readLink(' https://www.beaconjournal.com/story/news/2026/12/24/x/1/?utm_source=a&id=2 ');
  assert.deepEqual(link, { url: 'https://www.beaconjournal.com/story/news/2026/12/24/x/1/?id=2', outlet: 'Akron Beacon Journal', date: '2026-12-24' });
  const story = { ...link, title: 'A | B', topic: 'Education', highlight: true, main: true };
  assert.deepEqual(parseStories(formatStory(story)), [story]);
  assert.equal(readLink('javascript:alert(1)'), null);
});

test('the main story leads the highlights wherever it sits in the list', () => {
  const line = (stars, title) => `${stars} 2026-01-01 | O | Community | ${title} | https://a.org/${title}`;
  const list = [line('*', 'a'), line('', 'b'), line('*', 'c'), line('**', 'd')].join('\n');
  assert.deepEqual(pickHighlights(parseStories(list)).map((s) => s.title), ['d', 'a', 'c']);
  assert.deepEqual(pickHighlights([]), []);
});
