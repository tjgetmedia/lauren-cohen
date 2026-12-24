export const TOPICS = ['Health care', 'Community', 'Education', 'Politics and policy', 'Business', 'Arts and culture'];

const OUTLETS = {
  'beaconjournal.com': 'Akron Beacon Journal',
  'usatoday.com': 'USA TODAY',
  'signalakron.org': 'Signal Akron',
  'theportager.com': 'The Portager',
  'thesummiteer.org': 'The Summiteer',
  'theburr.com': 'The Burr Magazine',
  'kentstater.com': 'The Kent Stater',
  'kentwired.com': 'The Kent Stater',
  'thelandcle.org': 'The Land',
  'ohiocapitaljournal.com': 'Ohio Capital Journal',
};

// Reads stories.txt. A line with a mistake is skipped, so one typo can't take the site down.
export function parseStories(text) {
  const stories = [];
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    const featured = line.trim().startsWith('*');
    const parts = line.replace(/^\s*\*/, '').split('|').map((part) => part.trim());
    const [date, outlet, topic] = parts;
    const url = parts.at(-1);
    const title = parts.slice(3, -1).join(' | ');
    if (parts.length < 5 || !title || !/^https?:\/\//.test(url)) {
      console.warn('Skipped a line in stories.txt:', line);
      continue;
    }
    stories.push({ title, url, outlet, topic, featured, date: isDate(date) ? date : '' });
  }
  return stories;
}

export const formatStory = ({ date, outlet, topic, title, url, featured }) =>
  `${featured ? '* ' : ''}${[date, outlet, topic, title.replace(/\s+/g, ' ').trim(), url].join(' | ')}`;

// Works out what it can from a pasted link: tracking removed, outlet name, and the date if the link holds one.
export function readLink(text) {
  let url;
  try {
    url = new URL(text.trim());
  } catch {
    return null;
  }
  if (!/^https?:$/.test(url.protocol)) return null;
  for (const key of [...url.searchParams.keys()]) {
    if (/^(utm_|mc_|fbclid|gclid|taid|link_source)/.test(key)) url.searchParams.delete(key);
  }
  const date = url.pathname.match(/\/(20\d\d)[/-](\d\d)[/-](\d\d)\//);
  return { url: url.href, outlet: OUTLETS[url.hostname.replace(/^www\./, '')] || '', date: date ? date.slice(1).join('-') : '' };
}

function isDate(date) {
  return /^20\d\d-\d\d-\d\d$/.test(date) && !Number.isNaN(+new Date(`${date}T12:00`));
}

export function formatDate(date) {
  return new Date(`${date}T12:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

// Lowercase with straight quotes, so typed searches match curly-quoted headlines.
export const searchable = (text) => text.toLowerCase().replace(/[‘’]/g, "'").replace(/[“”]/g, '"');
