import Image from "next/image";
import portrait from "../../public/Photos/portrait.png";
import { profile, featured, others, skills, timeline, certifications, languages } from "./data";
import EmailLink from "./EmailLink";
import ImageModal from "./ImageModal";
import { cacheLife } from "next/cache";
import ThemeToggle from "./ThemeToggle";
import Motion from "./Motion";

import PointCloud from "./PointCloud";
import { description, siteUrl, title } from "./site";

const cvUrl = "/Resume-Mohammed-Lahoua.pdf";

const skillIcons = {
  pipeline: "M2 3h6v6H2z M16 15h6v6h-6z M8 6h5v12h3 M2 15h6v6H2z M8 18h5",
  network: "M12 2a3 3 0 1 0 .01 0 M5 15a3 3 0 1 0 .01 0 M19 15a3 3 0 1 0 .01 0 M11 8l-5 7m7-7 5 7M8 18h8",
  database: "M3 6a9 3.5 0 1 0 18 0 9 3.5 0 1 0-18 0 M3 6v12a9 3.5 0 0 0 18 0V6 M3 12a9 3.5 0 0 0 18 0",
  code: "m7 7-5 5 5 5m10-10 5 5-5 5M14 3l-4 18",
  chart: "M3 3v18h18M8 16v-5m5 5V4m5 12V8",
};

function Arrow() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" /></svg>;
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
      View on GitHub <Arrow />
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
      <a className="skip" href="#top">Skip to content</a>
      <header className="nav">
        <div className="wrap">
          <a href="#top" className="brand" aria-label={profile.name}>
            <svg width="52" height="32" viewBox="0 0 52 32" fill="currentColor" aria-hidden="true">
              <path d="M0 29 7 3h6l5 13L30 3h6l-7 26h-6l4-15-11 12-5-12-4 15zm33 0 7-26h6l-5.5 20H52l-1.6 6z" />
            </svg>
          </a>
          <nav aria-label="Main">
            <span className="nav-marker" aria-hidden="true" />
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#journey">Journey</a>
            <a href="#certifications">Certifications</a>
          </nav>
          <div className="tools">
            <Motion />
            <ThemeToggle />
            <a href="#contact">Contact <Arrow /></a>
          </div>
        </div>
      </header>

      <main id="top" tabIndex={-1}>
        {/* Tells search engines who this page is about. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfilePage",
              url: siteUrl,
              name: title,
              description,
              mainEntity: {
                "@type": "Person",
                "@id": `${siteUrl}#person`,
                name: profile.name,
                url: siteUrl,
                image: `${siteUrl}Photos/portrait.png`,
                description: profile.intro,
                knowsAbout: ["Artificial intelligence", "Data engineering", "Data analytics"],
                homeLocation: { "@type": "Place", name: "Temara, Morocco" },
                sameAs: [profile.github, profile.linkedin],
              },
            }).replace(/</g, "\\u003c"),
          }}
        />
        <section className="wrap hero">
          <div>
            <p className="status">{profile.status}</p>
            <h1 aria-label={profile.name}>
              {profile.name.split(" ").map((word, index) => (
                <span className="name-word" aria-hidden="true" key={word}>
                  {index > 0 && " "}
                  {Array.from(word, (letter, i) => <span key={i}>{letter}</span>)}
                </span>
              ))}<span className="period" aria-hidden="true">.</span>
            </h1>
            <p className="role">{profile.headline}</p>
            <p className="intro">{profile.intro}</p>
            <div className="actions">
              <a className="button" href="#projects">Explore projects <Arrow /></a>
              <div className="cv-actions">
                <a className="button ghost" href={cvUrl} target="_blank" rel="noopener noreferrer" aria-label="View CV (opens in a new tab)">View CV <Arrow /></a>
                <a className="button ghost cv-download" href={cvUrl} download aria-label="Download CV" title="Download CV">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M12 2v13m-5-5 5 5 5-5M4 15v6h16v-6"/></svg>
                </a>
              </div>
            </div>
          </div>
          <PointCloud />
          <div className="hero-footer">
            <div className="social">
              <a href={profile.github} target="_blank" rel="noreferrer">
                <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.39v-1.49c-2.23.49-2.7-.95-2.7-.95-.36-.93-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.81.06 1.23.83 1.23.83.72 1.23 1.88.88 2.34.67.07-.52.28-.88.51-1.08-1.78-.2-3.65-.89-3.65-3.96 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.64 7.64 0 0 1 4 0c1.52-1.03 2.19-.82 2.19-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.08-1.87 3.75-3.66 3.95.29.25.54.74.54 1.49v2.2c0 .22.15.46.55.39A8 8 0 0 0 8 0Z"/>
                </svg>
                GitHub <Arrow />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2ZM4.5 9H8v11H4.5ZM6.25 3.7a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM10 9v11h3.4v-5.5c0-3.4 3.8-3.6 3.8 0V20h3.4v-6.7c0-5.4-5.7-5.6-7.3-2.8V9Z"/>
                </svg>
                LinkedIn <Arrow />
              </a>
              <a href={`mailto:${profile.email}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>
                </svg>
                Email <Arrow />
              </a>
            </div>
            <span>Temara, Morocco</span>
          </div>
        </section>


        <section id="about" className="wrap about reveal">
          <figure className="portrait">
            <Image src={portrait} alt={profile.name} sizes="(max-width: 460px) 90vw, (max-width: 900px) 410px, (max-width: 1400px) 37vw, 513px" placeholder="blur" />
            <figcaption>Based in Temara, Morocco</figcaption>
          </figure>
          <div>
            <h2>About me<span>.</span></h2>
            {profile.about.map((p) => <p key={p}>{p}</p>)}
            <dl className="languages" aria-label="Languages">
              {languages.map(({ name, level }) => (
                <div key={name}><dt>{name}</dt><dd>{level}</dd></div>
              ))}
            </dl>
          </div>
        </section>


        <section id="projects" className="wrap">
          <h2>Featured projects<span>.</span></h2>
          <div className="featured">
            {featured.map((p, index) => (
              <article key={p.title} className="feature reveal">
                <div className="project-copy">
                  <p className="category">{String(index + 1).padStart(2, "0")} &nbsp;/&nbsp; {p.category}</p>
                  <h3>{p.title}</h3>
                  <p className="muted">{p.summary}</p>
                  <dl className="metrics">
                    {p.metrics.map(({ value, label }) => (
                      <div key={label}><dt>{label}</dt><dd><span className="sr-only">{value}</span><span aria-hidden="true" className="reading">{value}</span></dd></div>
                    ))}
                  </dl>
                  {p.note && <p className="finding">{p.note}</p>}
                  <Tags items={p.tags} />
                  <CodeLink href={p.link} title={p.title} />
                </div>
                <ImageModal src={p.image} alt={`${p.title} screenshot`} />
              </article>
            ))}
          </div>
          <div className="archive">
            <h2>More projects</h2>
            {others.map((p) => (
              <details key={p.title}>
                <summary>{p.title}</summary>
                <div>
                  <p className="muted">{p.summary}</p>
                  <Tags items={p.tags} />
                  <CodeLink href={p.link} title={p.title} />
                </div>
              </details>
            ))}
          </div>
        </section>

        <section id="skills" className="wrap reveal">
          <h2>Skills<span>.</span></h2>
          {skills.map((s) => (
            <div key={s.group} className="discipline">
              <h3>
                <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={skillIcons[s.icon]} />
                </svg>
                {s.group}
              </h3>
              <ul>{s.items.map(item => <li key={item}>{item}</li>)}</ul>
            </div>
          ))}
        </section>

        <section id="journey" className="wrap reveal">
          <h2>Experience &amp; education<span>.</span></h2>
          <ol className="timeline">
            {timeline.map((t) => (
              <li key={t.title}>
                <span className="when">{t.when}</span>
                <div>
                  <p className="category">{t.kind}</p>
                  <h3>{t.title}</h3>
                  <p className="muted">{t.where}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="certifications" className="wrap reveal">
          <h2>Certifications<span>.</span></h2>
          <div className="issuers">
            {certifications.map((c) => (
              <div key={c.issuer}>
                <h3>{c.issuer}</h3>
                <ul>{c.items.map(i => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="contact">
          <svg className="waves" viewBox="0 0 720 500" preserveAspectRatio="none" fill="none" stroke="currentColor" aria-hidden="true">
            {Array.from({ length: 48 }, (_, i) => (
              <path key={i} opacity={.22 + i / 80}
                d={`M0 ${450-i*3} C250 ${480-i*10} 310 ${65+i*13} 500 ${210+i*4} S680 ${410-i*11} 760 ${50+i*4}`} />
            ))}
          </svg>
          <div className="wrap reveal">
            <p className="status">{profile.status}</p>
            <h2>Let’s work<br />together<span>.</span></h2>
            <p className="muted">I’m looking for a final-year internship in AI, data engineering or analytics.</p>
            <EmailLink email={profile.email} />
          </div>
        </section>
      </main>

      <footer className="wrap muted">
        <span>© <CurrentYear /> {profile.name}</span>
        <div className="social">
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub <Arrow /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
          <a href={cvUrl} target="_blank" rel="noopener noreferrer" aria-label="View CV (opens in a new tab)">CV <Arrow /></a>
        </div>
        <a className="back-top" href="#top">Back to top
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 21V3m-8 8 8-8 8 8"/></svg>
        </a>
      </footer>
    </>
  );
}
