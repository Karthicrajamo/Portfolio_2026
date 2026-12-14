import React, {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import './style.css';
import {resume, links} from './config.js';
import {diagrams, snapshot, work, jobs, principles} from './data.js';

const STAGE_MS = 4800;
const prefersReducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Résumé links: local file gets the download attribute; a remote (Drive) link is served as-is. */
function ResumeLink({className, children, view = false}) {
  const href = view ? resume.view : resume.download;
  const props = resume.remote || view ? {target: view ? '_blank' : undefined, rel: 'noopener'} : {download: 'Karthic-Raja-Resume.pdf'};
  return <a className={className} href={href} {...props}>{children}</a>;
}

function Diagram() {
  const [which, setWhich] = useState(0);
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(() => !prefersReducedMotion());
  const [hover, setHover] = useState(false);
  const running = auto && !hover;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setActive(a => (a + 1) % stages.length), STAGE_MS);
    return () => clearTimeout(t);
  }, [running, active]);

  const d = diagrams[which];
  const stages = d.stages;
  const p = stages[active];
  const pick = i => { setWhich(i); setActive(0); };
  return (
    <figure className="diagram" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onFocus={() => setHover(true)} onBlur={() => setHover(false)}>
      <div className="diag-top">
        <span className="diag-symbol" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 2v20M2 12h20M5 5l14 14m0-14L5 19"/></svg></span>
        <span><strong>{d.title}</strong><small>{d.subtitle}</small></span>
        <span className="diagram-switch" role="group" aria-label="Choose project">
          {diagrams.map((x, i) => <button key={x.id} type="button" aria-pressed={i === which} onClick={() => pick(i)}>{x.title}</button>)}
        </span>
      </div>
      <div className="diagram-tools" role="group" aria-label={d.title + ' architecture stages'}>
        {stages.map((s, i) => (
          <button key={s.key} aria-pressed={i === active} onClick={() => { setActive(i); setAuto(false); }}>
            <span className="stage-num">{i + 1}</span>{s.name}
            {i === active && running && <span className="stage-timer" style={{animationDuration: STAGE_MS + 'ms'}} aria-hidden="true"/>}
          </button>
        ))}
      </div>
      <div className="diagram-stage" aria-live="polite">
        <div className="pipeline" key={d.id + p.key} aria-label={p.steps.join(', then ')}>
          {p.steps.map((s, i) => <div className="pipe" key={s} style={{'--i': i}}><span className="pipe-icon" aria-hidden="true">{['▤', '⊞', '◈'][i]}</span><span>{s}</span></div>)}
        </div>
        <div className="diag-label">{p.label}</div>
        <p className="diag-copy">{p.caption}</p>
      </div>
      <figcaption>
        <span>Project architecture, illustrative</span>
        <a href={'#' + d.id}>Read the case study</a>
      </figcaption>
    </figure>
  );
}

function Artwork({theme}) {
  return <div className={'art ' + theme} aria-hidden="true">
    {theme === 'blue' ? <svg viewBox="0 0 356 145"><path className="wire" d="M63 79h90m55 0h86M179 22v34m0 47v25M75 31l95 45m101-45l-83 45M92 126l80-43m93 40l-80-38"/><circle cx="179" cy="79" r="39" fill="none" stroke="currentColor" opacity=".38"/><circle cx="179" cy="79" r="25" fill="currentColor"/><path d="M169 73h20m-20 6h20m-20 6h15" stroke="white" strokeWidth="2"/><circle cx="63" cy="79" r="8" fill="currentColor"/><circle cx="294" cy="79" r="8" fill="currentColor"/>{[[75, 31], [271, 31], [92, 126], [265, 123], [179, 22], [179, 128]].map(([x, y]) => <circle key={x + ',' + y} cx={x} cy={y} r="4" fill="currentColor"/>)}</svg>
      : theme === 'amber' ? <svg viewBox="0 0 356 145"><path className="wire" d="M66 40h58m-58 35h58m-58 35h58M232 40h58m-58 35h58m-58 35h58M124 40l32 30m-32 5h32m-32 35l32-30m44-10l32-30m-32 35h32m-32 5l32 30"/>{[40, 75, 110].map(y => <g key={y}><circle cx="58" cy={y} r="7" fill="none" stroke="currentColor"/><circle cx="298" cy={y} r="7" fill="currentColor"/></g>)}<rect x="152" y="47" width="52" height="56" rx="8" fill="currentColor"/><path d="M165 64h26m-26 10h26m-26 10h17" stroke="white" strokeWidth="2"/></svg>
      : theme === 'violet' ? <svg viewBox="0 0 356 145"><path className="wire" d="M71 74h219m-108 0v-37m0 37v36"/><rect x="47" y="57" width="61" height="35" rx="5" fill="none" stroke="currentColor"/><rect x="146" y="53" width="69" height="42" rx="6" fill="currentColor"/><path d="M164 68h34m-34 11h23" stroke="white" strokeWidth="2"/><rect x="254" y="57" width="61" height="35" rx="5" fill="none" stroke="currentColor"/><circle cx="181" cy="37" r="4" fill="currentColor"/><circle cx="181" cy="111" r="4" fill="currentColor"/><path d="M62 74h30m178 0h30" stroke="currentColor"/></svg>
      : <svg viewBox="0 0 356 145"><rect x="99" y="26" width="158" height="97" rx="6" fill="none" stroke="currentColor"/><path d="M100 49h156m-156 24h156m-156 25h156m-46-48v72m-63-72v72" stroke="currentColor" opacity=".55"/><rect x="100" y="74" width="156" height="24" fill="currentColor" opacity=".12"/><path d="M220 86l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="114" cy="38" r="2" fill="currentColor"/><circle cx="122" cy="38" r="2" fill="currentColor"/></svg>}
  </div>;
}

function Project({p}) {
  return <article className="project" id={p.id}>
    <Artwork theme={p.theme}/>
    <div className="project-body">
      <div className="eyebrow">{p.type}</div>
      <h3>{p.name}</h3>
      <p>{p.sub}</p>
      <ul className="chips" aria-label="Technologies">{p.tags.map(t => <li key={t}>{t}</li>)}</ul>
      <p className="span">{p.span}</p>
      <details>
        <summary>Read case study</summary>
        <dl>
          <dt>The problem</dt><dd>{p.problem}</dd>
          <dt>Engineering decisions</dt><dd>{p.decision}</dd>
          <dt>What shipped</dt><dd>{p.result}</dd>
        </dl>
      </details>
      <p className="ask"><strong>Ask me about</strong> {p.ask}</p>
      {p.links && <div className="mini-links"><a href={links.npm}>View npm package</a><a href={links.tableRepo}>Source code</a></div>}
      {p.repo && <div className="mini-links"><a href={p.repo}>Source code on GitHub</a></div>}
    </div>
  </article>;
}

const EMAIL = 'karthicraja2812@gmail.com';

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 2200); }
    catch (e) { window.location.href = 'mailto:' + EMAIL; }
  };
  return <div className="email-row">
    <a className="email" href={'mailto:' + EMAIL}>{EMAIL}</a>
    <button type="button" className="copy" onClick={copy} aria-live="polite">{copied ? 'Copied ✓' : 'Copy email'}</button>
  </div>;
}

/* Fade sections in as they scroll into view; skipped when the user prefers reduced motion. */
function useReveal() {
  useEffect(() => {
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) return;
    const els = document.querySelectorAll('.reveal');
    els.forEach(el => el.classList.add('pre'));
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.remove('pre'); io.unobserve(e.target); }
    }), {rootMargin: '0px 0px -8% 0px'});
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const NAV = [['work', 'Work'], ['experience', 'Experience'], ['approach', 'Approach'], ['contact', 'Contact']];

function useActiveSection(ids) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    const els = ids.map(id => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
    }, {rootMargin: '-45% 0px -50% 0px'});
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

function Header() {
  const active = useActiveSection(NAV.map(n => n[0]));
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on(); window.addEventListener('scroll', on, {passive: true});
    return () => window.removeEventListener('scroll', on);
  }, []);
  return <header className={'header' + (scrolled ? ' scrolled' : '')} id="top">
    <div className="frame nav">
      <a href="#top" className="brand"><span className="mark" aria-hidden="true">K</span><span>Karthic Raja</span></a>
      <nav aria-label="Primary navigation">
        {NAV.map(([id, label]) => <a key={id} href={'#' + id} aria-current={active === id ? 'true' : undefined}>{label}</a>)}
      </nav>
      <div className="nav-end">
        <ThemeToggle/>
        <ResumeLink className="nav-cv">Résumé <span aria-hidden="true">↓</span></ResumeLink>
      </div>
    </div>
  </header>;
}

/* Theme: index.html sets data-theme before first paint (saved choice, else system setting). */
function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light');
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const follow = e => { if (!localStorage.getItem('theme')) setTheme(e.matches ? 'dark' : 'light'); };
    mq.addEventListener('change', follow);
    return () => mq.removeEventListener('change', follow);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#101318' : '#f7f6f1');
  }, [theme]);
  const next = theme === 'dark' ? 'light' : 'dark';
  return <button type="button" className="theme-toggle" aria-label={`Switch to ${next} theme`} title={`Switch to ${next} theme`}
    onClick={() => { localStorage.setItem('theme', next); setTheme(next); }}>
    <svg className="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg>
    <svg className="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
  </button>;
}

function App() {
  useReveal();
  return <>
    <a href="#main" className="skip">Skip to content</a>
    <Header/>
    <main id="main">
      <section className="frame hero" aria-labelledby="hero-title">
        <div className="intro">
          <p className="status"><span className="pulse" aria-hidden="true"></span>Immediate joiner · Coimbatore, Chennai, Bengaluru, Hyderabad or remote</p>
          <h1 id="hero-title">Karthic Raja<span className="dot">.</span><br/><em>Java full-stack<br className="wide"/> engineer.</em></h1>
          <p className="lede">I build production applications and APIs with Java 21, Spring Boot, React and Next.js, and stay with them through testing, release and production support.</p>
          <div className="actions">
            <ResumeLink className="button primary">Download résumé</ResumeLink>
            <a className="button secondary" href="#work">See selected work</a>
          </div>
          <dl className="proof">
            <div><dt>30%</dt><dd>faster page loads at Harness Digitech</dd></div>
            <div><dt>25%</dt><dd>fewer production bugs at Neulancers</dd></div>
            <div><dt>2</dt><dd>production-style AI backends: Prism and DocMind</dd></div>
          </dl>
        </div>
        <Diagram/>
      </section>

      <section className="snapshot" aria-labelledby="snapshot-title">
        <div className="frame snapshot-inner">
          <h2 id="snapshot-title" className="visually-hidden">Candidate snapshot</h2>
          <dl>{snapshot.map(s => <div key={s.term}><dt>{s.term}</dt><dd>{s.value}</dd></div>)}</dl>
          <ResumeLink className="snapshot-cv" view>Open résumé in a new tab</ResumeLink>
        </div>
      </section>

      <section id="work" className="frame section work" aria-labelledby="work-title">
        <div className="section-top"><div><p className="eyebrow">PROJECTS</p><h2 id="work-title">Selected work</h2></div><p>What each project does, how it works, and the decisions behind it.</p></div>
        <div className="projects">{work.map(p => <div className="reveal" key={p.id}><Project p={p}/></div>)}</div>
      </section>

      <section id="experience" className="experience" aria-labelledby="experience-title">
        <div className="frame section">
          <div className="section-top"><div><p className="eyebrow">PROFESSIONAL EXPERIENCE</p><h2 id="experience-title">Work in production</h2></div><p>Three years building and supporting web applications and APIs, and AI engineering since July 2026.</p></div>
          <div className="jobs">{jobs.map(j => <article className="job reveal" key={j.company}>
            <div><h3>{j.company}</h3><p className="role">{j.role}</p><p className="dates">{j.dates}, {j.location}</p></div>
            <div>
              <ul className="points">{j.points.map(pt => <li key={pt}>{pt}</li>)}</ul>
              <ul className="chips" aria-label="Technologies">{j.stack.map(t => <li key={t}>{t}</li>)}</ul>
            </div>
            <div className="metric"><strong>{j.metric}</strong><span>{j.outcome}</span></div>
          </article>)}</div>
        </div>
      </section>

      <section id="approach" className="frame section approach" aria-labelledby="approach-title">
        <div className="section-top"><div><p className="eyebrow">HOW I WORK</p><h2 id="approach-title">Engineering habits</h2></div><p>The principles behind the work above, and where each one shows up.</p></div>
        <ol className="principles">{principles.map(pr => <li className="reveal" key={pr.title}><h3>{pr.title}</h3><p>{pr.proof}</p></li>)}</ol>
      </section>

      <section className="frame section background" id="background" aria-labelledby="background-title">
        <div className="section-top"><div><p className="eyebrow">TECHNICAL PROFILE</p><h2 id="background-title">Toolkit &amp; education</h2></div><p>The technologies I use across application development, data, and releases.</p></div>
        <div className="profile-grid"><div className="toolkit">
          <div><h3>Backend &amp; data</h3><p>Java 21, Spring Boot, REST APIs, JPA, WebFlux, Oracle SQL, PostgreSQL and pgvector.</p></div>
          <div><h3>Frontend &amp; mobile</h3><p>React, Next.js SSR/SSG, TypeScript, Redux, Tailwind CSS and React Native.</p></div>
          <div><h3>Cloud, testing &amp; releases</h3><p>AWS, Docker, CI/CD, Git, Postman, integration tests, monitoring and production support.</p></div>
          <div><h3>Applied AI</h3><p>Spring AI, retrieval-augmented generation, embeddings, pgvector, LLM gateways and provider failover. I use Copilot, Claude Code and ChatGPT daily and review generated code before shipping it.</p></div>
        </div><aside className="education" aria-label="Education and training">
          <p className="eyebrow">EDUCATION &amp; TRAINING</p>
          <h3>Master of Computer Applications</h3><p>Dr. SNS Rajalakshmi College, Coimbatore, 2021 – 2023</p>
          <h3>AI-First Software Engineering</h3><p>Airtribe, LLM integration, in progress</p>
        </aside></div>
      </section>

      <section id="contact" className="frame contact" aria-labelledby="contact-title">
        <div><p className="eyebrow">CONTACT</p><h2 id="contact-title">Let’s talk about your team.</h2><p>Hiring for a Java, Spring Boot, full-stack or AI backend role? I can join immediately. Email or LinkedIn reaches me fastest.</p><CopyEmail/></div>
        <div className="contact-links">
          <a className="button primary" href={links.linkedin}>Message on LinkedIn</a>
          <ResumeLink className="button secondary">Download résumé</ResumeLink>
          <a className="button secondary" href={links.github}>GitHub</a>
        </div>
      </section>
    </main>
    <footer className="footer"><div className="frame"><span>Karthic Raja, Coimbatore</span><a href="#top">Back to top</a></div></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);
