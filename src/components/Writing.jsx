import { advocacy, poetry } from '../data/profile.js';

const groups = [
  { title: 'Poetry', items: poetry },
  { title: 'Advocacy', items: advocacy },
];

export default function Writing() {
  return (
    <section id="writing">
      <h2>Poetry and advocacy</h2>
      {groups.map(({ title, items }) => (
        <div className="row" key={title}>
          <h3>{title}</h3>
          <div className="pair">
            {items.map((item) => (
              <a className="story" key={item.url} href={item.url}>
                <span className="headline">{item.title}</span>
                <span className="meta">{item.note}</span>
              </a>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
