export const metadata = {
  title: "PRO-FILE — Azali Bol",
  description: "Professional profile, engineering experience and independent technology work by Azali Bol.",
  openGraph: {
    title: "PRO-FILE — Azali Bol",
    description: "Engineering, analysis and independent technology development.",
    type: "profile",
  },
};

const projects = [
  {
    number: "01",
    name: "OneAIPlus",
    category: "AI workspace · enterprise platform",
    description: "A unified AI workspace direction bringing model access, orchestration and specialist tools into one environment. External verification and commercial launch remain separate milestones.",
    status: "Product development",
  },
  {
    number: "02",
    name: "Unity AI Voice Interface",
    category: "Voice-first AI interface",
    description: "An AI interface project exploring voice interaction, web roaming and integration with connected AI services.",
    status: "Independent technology project",
  },
  {
    number: "03",
    name: "XParallel",
    category: "Interoperability infrastructure",
    description: "An infrastructure concept for connecting independent AI systems, services and execution environments through governed interfaces.",
    status: "Infrastructure research",
  },
  {
    number: "04",
    name: "NOLEDGE",
    category: "Structural knowledge research",
    description: "An independent framework exploring formal organization, representation and retrieval of information.",
    status: "Research and development",
  },
  {
    number: "05",
    name: "Other ventures",
    category: "NexAI · IDEAS · Legal AI · Prolinkducer",
    description: "Distinct explorations across AI assistance, ideas exchange, legal technology and creator infrastructure.",
    status: "Separate projects",
  },
];

const capabilities = [
  ["Engineering analysis", "Mechanical systems, thermal processes and practical problem-solving."],
  ["Systems thinking", "Breaking complex ideas into structures, interfaces and workable development paths."],
  ["AI infrastructure", "Exploring orchestration, interoperability, knowledge systems and human-controlled execution."],
  ["Product development", "Translating early concepts into defined products, workflows and technical requirements."],
];

function IdentityMark() {
  return (
    <svg viewBox="0 0 100 100" role="img" aria-label="PRO-FILE emblem: metallic profile P with a person silhouette and tilted blue orbital ring">
      <defs>
        <linearGradient id="profileMetal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f4f7fb" />
          <stop offset="48%" stopColor="#9ba9b9" />
          <stop offset="100%" stopColor="#e4ebf3" />
        </linearGradient>
      </defs>
      <ellipse cx="50" cy="50" rx="43" ry="24" transform="rotate(-17 50 50)" fill="none" stroke="#58aaff" strokeWidth="3.2" />
      <path d="M29 83V17h26c17 0 27 10 27 25S72 67 55 67H44v16H29Zm15-30h10c9 0 14-4 14-11s-5-11-14-11H44v22Z" fill="url(#profileMetal)" />
      <circle cx="55" cy="35" r="6.2" fill="#101a27" />
      <path d="M44 56c1.5-9 5.1-13 11-13s9.5 4 11 13" fill="#101a27" />
    </svg>
  );
}

export default function ProfilePage() {
  return (
    <main className="profile-site">
      <header className="profile-nav">
        <a className="profile-brand" href="/" aria-label="Axaliai home">
          <span className="profile-orbit"><IdentityMark /></span>
          <span>PRO-FILE<small>AZALI BOL / PROFESSIONAL PROFILE</small></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#profile">Overview</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="profile-back" href="https://github.com/axali-sys" target="_blank" rel="noreferrer">AXALIAI <span>↗</span></a>
      </header>

      <section className="profile-hero" id="profile">
        <div className="profile-hero-top">
          <p className="profile-eyebrow"><span className="profile-live-dot" /> ENGINEERING / ANALYSIS / TECHNOLOGY</p>
          <span className="profile-index">INDEPENDENT PROFILE — 001</span>
        </div>
        <div className="profile-hero-grid">
          <div className="profile-hero-copy">
            <h1>Ideas shaped<br /><em>into systems.</em></h1>
            <p className="profile-lead">Mechanical and thermal engineer, analyst and independent creator working across engineering, AI infrastructure and technology concepts.</p>
            <div className="profile-actions">
              <a href="#experience" className="profile-primary">Explore profile <span>↗</span></a>
              <a href="https://github.com/axali-sys/Unity-AI-Voice-Interface" target="_blank" rel="noreferrer" className="profile-secondary">View GitHub work ↗</a>
            </div>
          </div>
          <div className="profile-identity-panel">
            <div className="profile-monogram">
              <span className="profile-ring"><IdentityMark /></span>
              <span className="profile-mark-caption">PERSON / IDEAS / SYSTEMS</span>
            </div>
            <div className="profile-identity-caption">
              <span>PROFILE ID</span><strong>AB—001</strong>
              <span>DISCIPLINE</span><strong>ENGINEERING + TECHNOLOGY</strong>
            </div>
          </div>
        </div>
        <div className="profile-meta">
          <span>MECHANICAL & THERMAL ENGINEERING</span>
          <span>OILFIELD CONTRACTING EXPERIENCE</span>
          <span>INDEPENDENT TECHNOLOGY DEVELOPMENT</span>
        </div>
      </section>

      <section className="profile-section" id="experience">
        <div className="profile-section-heading">
          <p className="profile-eyebrow">01 / PROFESSIONAL BACKGROUND</p>
          <span className="profile-section-note">FOUNDATION & EXPERIENCE</span>
        </div>
        <h2>Engineering foundations.<br /><em>Systems-level thinking.</em></h2>
        <div className="profile-experience-grid">
          <article className="profile-experience-card">
            <span className="profile-card-number">01</span>
            <p className="profile-card-label">EDUCATION</p>
            <h3>Mechanical & Thermal Engineering</h3>
            <p>Engineering degree completed in 2021, with a foundation in mechanical systems, thermal processes and practical engineering analysis.</p>
            <span className="profile-card-foot">ACADEMIC FOUNDATION / 2021</span>
          </article>
          <article className="profile-experience-card">
            <span className="profile-card-number">02</span>
            <p className="profile-card-label">INDUSTRY</p>
            <h3>Oilfield contracting</h3>
            <p>Professional contracting experience associated with Dietsmann and SPOC, contributing to an understanding of industrial and operational environments.</p>
            <span className="profile-card-foot">ENERGY / INDUSTRIAL ENVIRONMENTS</span>
          </article>
          <article className="profile-experience-card">
            <span className="profile-card-number">03</span>
            <p className="profile-card-label">APPROACH</p>
            <h3>Analyst and creator</h3>
            <p>Focused on understanding complex systems, structuring ideas, comparing technical approaches and translating concepts into practical development paths.</p>
            <span className="profile-card-foot">ANALYSIS / SYSTEM DESIGN</span>
          </article>
        </div>
      </section>

      <section className="profile-section profile-projects" id="projects">
        <div className="profile-section-heading">
          <p className="profile-eyebrow">02 / SELECTED TECHNOLOGY WORK</p>
          <span className="profile-section-note">A PORTFOLIO OF DISTINCT IDENTITIES</span>
        </div>
        <h2>Independent projects.<br /><em>Connected by ideas.</em></h2>
        <p className="profile-section-intro">A selection of projects and research directions. Each has its own purpose and development path; planned capabilities are not presented as independently verified services.</p>
        <div className="profile-project-list">
          {projects.map((project) => (
            <article key={project.number} className="profile-project-card">
              <span className="profile-project-number">{project.number}</span>
              <div className="profile-project-main">
                <div className="profile-project-heading">
                  <h3>{project.name}</h3>
                  <span>{project.category}</span>
                </div>
                <p>{project.description}</p>
                <small>{project.status}</small>
              </div>
              <span className="profile-project-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="profile-section profile-capabilities" id="capabilities">
        <div className="profile-section-heading">
          <p className="profile-eyebrow">03 / AREAS OF WORK</p>
          <span className="profile-section-note">PRACTICE & EXPLORATION</span>
        </div>
        <h2>From technical foundations<br /><em>to new possibilities.</em></h2>
        <div className="profile-capability-grid">
          {capabilities.map(([title, description], index) => (
            <article key={title}>
              <span>0{index + 1}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="profile-contact" id="contact">
        <p className="profile-eyebrow">04 / PROFESSIONAL ENQUIRIES</p>
        <h2>Open to meaningful<br /><em>professional connections.</em></h2>
        <p>For engineering opportunities, project collaboration, technology licensing or partnership discussions.</p>
        <a href="https://github.com/axali-sys" target="_blank" rel="noreferrer">Connect through GitHub <span>↗</span></a>
      </section>

      <footer className="profile-footer">
        <span>© {new Date().getFullYear()} Azali Bol / PRO-FILE</span>
        <span>ENGINEERING · ANALYSIS · TECHNOLOGY</span>
        <a href="https://github.com/axali-sys" target="_blank" rel="noreferrer">AXALIAI / PROJECT ECOSYSTEM ↗</a>
      </footer>
    </main>
  );
}
