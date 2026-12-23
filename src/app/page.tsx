import { profile, featured, others, skills, timeline, certifications, languages } from "./data";
import ImageModal from "./ImageModal";
import { cacheLife } from "next/cache";
import ThemeToggle from "./ThemeToggle";

// Animated pipeline: sources -> clean & engineer -> analytics AND AI models.
function Pipeline() {
  const flows = [
    "M70 62 C70 95 180 85 180 120",
    "M180 62 L180 120",
    "M290 62 C290 95 180 85 180 120",
    "M180 160 C180 185 95 175 95 205",
    "M180 160 C180 185 265 175 265 205",
    "M95 245 L95 290",
    "M265 245 L265 290",
  ];
  const boxes = [
    { x: 25, y: 22, w: 90, label: "CSV", tone: "c2" },
    { x: 135, y: 22, w: 90, label: "Excel", tone: "c3" },
    { x: 245, y: 22, w: 90, label: "SQL", tone: "c4" },
    { x: 85, y: 120, w: 190, label: "Clean & engineer", tone: "c1" },
    { x: 20, y: 205, w: 150, label: "Warehouse", tone: "c2" },
    { x: 190, y: 205, w: 150, label: "Features", tone: "c3" },
  ];
  const bars = [26, 42, 34, 56, 68];
  const tones = ["c1", "c2", "c3", "c4"];
  // Little neural network: three columns of neurons.
  const xs = [215, 265, 315];
  const ys = [[312, 340, 368], [310, 333, 356, 379], [325, 355]];

  return (
    <svg className="pipeline" viewBox="0 0 360 440" role="img" aria-label="Data pipeline: raw sources are cleaned and engineered, then used for analytics dashboards and to train AI models">
      {flows.map((d) => <path key={d} className="flow" d={d} />)}
      {boxes.map((b) => (
        <g key={b.label} className={b.tone}>
          <rect className="node" x={b.x} y={b.y} width={b.w} height={40} rx={12} />
          <text x={b.x + b.w / 2} y={b.y + 25}>{b.label}</text>
        </g>
      ))}
      <rect className="screen" x={20} y={290} width={150} height={100} rx={16} />
      <rect className="screen" x={190} y={290} width={150} height={100} rx={16} />
      {bars.map((h, i) => (
        <rect key={i} className={`bar ${tones[i % 4]}`} x={38 + i * 26} y={380 - h} width={16} height={h} rx={4}
          style={{ animationDelay: `${i * 180}ms` }} />
      ))}
      {ys.slice(0, -1).flatMap((col, a) =>
        col.flatMap((y1, i) =>
          ys[a + 1].map((y2, j) => (
            <line key={`${a}-${i}-${j}`} className="edge" x1={xs[a]} y1={y1} x2={xs[a + 1]} y2={y2} />
          ))
        )
      )}
      {ys.flatMap((col, a) =>
        col.map((y, i) => (
          <circle key={`${a}-${i}`} className={`neuron ${tones[(a + i) % 4]}`} cx={xs[a]} cy={y} r={6}
            style={{ animationDelay: `${(a * 3 + i) * 150}ms` }} />
        ))
      )}
      <text className="label c1" x={95} y={420}>Analytics</text>
      <text className="label c3" x={265} y={420}>AI models</text>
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

async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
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
            <a href="#certifications">Certifications</a>
            <a href="#contact">Contact</a>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Tells search engines who this page is about. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: profile.name,
              jobTitle: profile.role,
              email: `mailto:${profile.email}`,
              sameAs: [profile.github, profile.linkedin],
            }),
          }}
        />
        <section className="wrap hero">
          <div>
            <p className="role">{profile.role}</p>
            <p className="status">{profile.status}</p>
            <h1>{profile.headline}</h1>
            <p className="intro">{profile.intro}</p>
            <div className="actions">
              <a className="button" href="#projects">See my projects</a>
              <a className="button ghost" href="#contact">Contact me</a>
              <a className="button" href="/Resume-Mohammed-Lahoua.pdf" target="_blank" rel="noopener noreferrer">See My Resume</a>
            </div>
          </div>
          <Pipeline />
        </section>


        <section id="about" className="wrap about reveal">
          {/*
          <div className="photo">
            {profile.photo ? <img src={profile.photo} alt={profile.name} /> : <span>Photo</span>}
          </div>
          */}
          <div>
            <h2>About me</h2>
            {profile.about.map((p) => <p key={p}>{p}</p>)}
            <p className="muted">{languages}</p>
          </div>
        </section>


        <section id="projects" className="wrap">
          <h2>Projects</h2>
          <div className="grid featured">
            {featured.map((p) => (
              <article key={p.title} className="card feature reveal">
                <div className="shot">
                  {p.image ? <ImageModal src={p.image} alt={`${p.title} screenshot`} /> : <span>{p.title}</span>}
                </div>
                <div className="body">
                  <h3>{p.title}</h3>
                  <p>{p.summary}</p>
                  <Tags items={p.tags} />
                  <p className="result">{p.result}</p>
                  <CodeLink href={p.link} title={p.title} />
                </div>
              </article>
            ))}
          </div>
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

        <section id="certifications" className="wrap reveal">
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
          <p>I&apos;m looking for a PFE in Data Engineering or Data Analysis.</p>
          <div className="actions">
            <a className="button" href={`mailto:${profile.email}`}>Email me</a>
            <a className="button ghost" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="button ghost" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          </div>
          <p>{profile.email}</p>
        </section>
      </main >

      <footer className="wrap muted">© <CurrentYear /> {profile.name}</footer>
    </>
  );
}
