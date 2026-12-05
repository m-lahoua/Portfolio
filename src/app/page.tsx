import { profile, featured, others, skills, timeline, certifications, languages } from "./data";

// The 21 hand landmarks that MediaPipe detects, drawn as an animated graphic.
const points = [
  [150, 340], [105, 310], [75, 270], [55, 232], [35, 200],
  [112, 215], [98, 160], [90, 120], [84, 82],
  [150, 205], [150, 142], [150, 98], [150, 55],
  [187, 213], [198, 156], [205, 116], [210, 78],
  [220, 235], [240, 194], [254, 164], [267, 134],
];
const bones = [
  [0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12], [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [0, 17], [17, 18], [18, 19], [19, 20],
];
const CURRENT_YEAR = new Date().getFullYear();

function Hand() {
  return (
    <svg className="hand" viewBox="0 0 300 380" aria-hidden="true">
      {bones.map(([a, b], i) => (
        <line key={i} x1={points[a][0]} y1={points[a][1]} x2={points[b][0]} y2={points[b][1]}
          pathLength={1} style={{ animationDelay: `${i * 60}ms` }} />
      ))}
      {points.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={6} style={{ animationDelay: `${i * 60}ms` }} />
      ))}
    </svg>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags">
      {items.map((t) => <li key={t}>{t}</li>)}
    </ul>
  );
}

function CodeLink({ href, title }: { href: string; title: string }) {
  if (!href) return null;
  return (
    <a className="code-link" href={href} target="_blank" rel="noreferrer" aria-label={`${title} on GitHub`}>
      View on GitHub →
    </a>
  );
}

export default function Home() {
  return (
    <>
      <header className="nav">
        <div className="wrap">
          <a href="#top" className="brand">{profile.name}</a>
          <nav>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#journey">Journey</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="wrap hero">
          <div>
            <p className="role">{profile.role}</p>
            <h1>{profile.headline}</h1>
            <p className="intro">{profile.intro}</p>
            <div className="actions">
              <a className="button" href="#projects">See my projects</a>
              <a className="button ghost" href="#contact">Contact me</a>
            </div>
          </div>
          <Hand />
        </section>

        <section id="about" className="wrap about reveal">
          <div className="photo">
            {profile.photo ? <img src={profile.photo} alt={profile.name} /> : <span>Photo</span>}
          </div>
          <div>
            <h2>About me</h2>
            {profile.about.map((p) => <p key={p}>{p}</p>)}
            <p className="muted">{languages}</p>
          </div>
        </section>

        <section id="projects" className="wrap">
          <h2>Projects</h2>
          {featured.map((p) => (
            <article key={p.title} className="card feature reveal">
              <div>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <Tags items={p.tags} />
                <CodeLink href={p.link} title={p.title} />
              </div>
              <p className="result">{p.result}</p>
            </article>
          ))}
          <div className="grid">
            {others.map((p) => (
              <article key={p.title} className="card reveal">
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <Tags items={p.tags} />
                <CodeLink href={p.link} title={p.title} />
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="wrap reveal">
          <h2>Skills</h2>
          <div className="grid">
            {skills.map((s) => (
              <div key={s.group} className="card">
                <h3>{s.group}</h3>
                <Tags items={s.items} />
              </div>
            ))}
          </div>
        </section>

        <section id="journey" className="wrap reveal">
          <h2>Experience & education</h2>
          <ol className="timeline">
            {timeline.map((t) => (
              <li key={t.title}>
                <span className="muted">{t.when}</span>
                <div>
                  <h3>{t.title}</h3>
                  <p>{t.where}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="wrap reveal">
          <h2>Certifications</h2>
          <div className="grid">
            {certifications.map((c) => (
              <div key={c.issuer} className="card">
                <h3>{c.issuer}</h3>
                <ul>{c.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="wrap contact reveal">
          <h2>Let&apos;s work together</h2>
          <p>I&apos;m looking for a PFE in AI or Data Science.</p>
          <div className="actions">
            <a className="button" href={`mailto:${profile.email}`}>Email me</a>
            <a className="button ghost" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="button ghost" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          </div>
          <p>{profile.email}</p>
        </section>
      </main>

      <footer className="wrap muted">
  ©     {CURRENT_YEAR} {profile.name}
      </footer>
    </>
  );
}
