import { electionShow, flashcasts, newscasts, videoReporting } from '../data/videos.js';

const groups = [
  { title: 'Election Show 2024', note: 'A 2.5-hour, team-produced broadcast for Kent Stater TV', videos: electionShow },
  { title: 'Newscast producer', note: 'Kent Stater TV, fall 2024', videos: newscasts },
  { title: 'Flashcast anchor', note: 'Kent Stater TV, spring 2024', videos: flashcasts },
  { title: 'Video reporting', note: 'Kent Stater TV and classwork', videos: videoReporting },
];

export default function Video() {
  return (
    <section id="video">
      <h2>Video</h2>
      {groups.map(({ title, note, videos }) => (
        <div className="row" key={title}>
          <div>
            <h3>{title}</h3>
            <p className="meta">{note}</p>
          </div>
          <div className="videos">
            {videos.map(({ label, url }) => (
              <a key={url} href={url}>
                {label}
              </a>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
