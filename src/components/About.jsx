import { awards, education, jobs } from '../data/profile.js';

export default function About() {
  return (
    <section id="about">
      <h2>About</h2>
      <div className="row">
        <h3>Experience</h3>
        <ul>
          {jobs.map(({ dates, role, employer }) => (
            <li className="job" key={role}>
              <span>
                <b>{role}</b>
                <br />
                {employer}
              </span>
              <span className="meta">{dates}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="row">
        <h3>Awards</h3>
        <ul className="pair">
          {awards.map((award) => (
            <li key={award}>{award}</li>
          ))}
        </ul>
      </div>
      <div className="row">
        <h3>Education</h3>
        <p>
          {education.degree}
          <br />
          {education.school}
        </p>
      </div>
    </section>
  );
}
