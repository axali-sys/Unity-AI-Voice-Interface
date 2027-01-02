export const metadata = {
  title: "PRO-FILE — Azali Bol",
  description: "Professional profile, engineering experience and independent technology work by Azali Bol.",
  openGraph: { title: "PRO-FILE — Azali Bol", description: "Professional profile, engineering experience and independent technology work by Azali Bol.", type: "profile" },
};

const projects = [
  { name: "OneAIPlus", type: "AI workspace · enterprise platform", detail: "A unified AI workspace concept bringing model access, orchestration and specialist tools into one environment. Commercial and independent verification remain in progress." },
  { name: "Unity AI Voice Interface", type: "Voice-first AI interface", detail: "An AI interface and integration project exploring voice interaction, web access and connected AI services." },
  { name: "XParallel", type: "Interoperability infrastructure", detail: "A proposed infrastructure for connecting independent AI systems, services and execution environments through governed interfaces." },
  { name: "NOLEDGE", type: "Structural knowledge research", detail: "An independent knowledge-structure framework exploring formal organization, representation and retrieval of information." },
  { name: "NexAI · IDEAS · Legal AI · Prolinkducer", type: "Independent concepts and products", detail: "Additional product explorations across AI assistance, ideas exchange, legal technology and creator infrastructure. Each remains a distinct project." },
];

export default function ProfilePage() {
  return <main className="profile-site">
    <header className="profile-nav">
      <a className="profile-brand" href="/"><span className="profile-orbit" aria-hidden="true"><svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="18" fill="none" stroke="currentColor" strokeWidth="1.8"/><path d="M2 24h44M15 39c1-8 4-12 9-12s8 4 9 12M24 24a6 6 0 1 0 0-12 6 6 0 0 0 0 12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/></svg></span><span>PRO-FILE<small>AZALI BOL · PROFESSIONAL PROFILE</small></span></a>
      <nav><a href="#profile">Profile</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#contact">Contact</a></nav>
      <a className="profile-back" href="/">AXALIAI ↗</a>
    </header>
    <section className="profile-hero" id="profile">
      <p className="profile-eyebrow">ENGINEERING · ANALYSIS · TECHNOLOGY</p>
      <div className="profile-hero-grid">
        <div><h1>Ideas shaped<br/><em>into systems.</em></h1><p className="profile-lead">Mechanical and thermal engineer, analyst and independent creator working across engineering, AI infrastructure and technology concepts.</p><div className="profile-actions"><a href="#experience" className="profile-primary">Explore my profile ↗</a><a href="https://github.com/axali-sys/Unity-AI-Voice-Interface" target="_blank" rel="noreferrer">GitHub portfolio ↗</a></div></div>
        <div className="profile-monogram" aria-label="PRO-FILE identity mark"><span className="profile-ring"><svg className="profile-person-mark" viewBox="0 0 180 180" role="img" aria-label="PRO-FILE human profile and orbit symbol"><circle cx="90" cy="90" r="67" fill="none" stroke="currentColor" strokeWidth="2.2"/><path d="M8 90h164" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M58 147c4-31 15-47 32-47s28 16 32 47" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round"/><circle cx="90" cy="73" r="20" fill="none" stroke="currentColor" strokeWidth="6"/></svg></span><small>PROFESSIONAL PROFILE / 001</small></div>
      </div>
      <div className="profile-meta"><span>MECHANICAL & THERMAL ENGINEERING</span><span>INDEPENDENT TECHNOLOGY DEVELOPMENT</span><span>RESEARCH & SYSTEMS THINKING</span></div>
    </section>
    <section className="profile-section" id="experience"><p className="profile-eyebrow">01 / PROFESSIONAL BACKGROUND</p><h2>Engineering foundations.<br/><em>Systems-level thinking.</em></h2><div className="profile-columns"><article><small>EDUCATION</small><h3>Mechanical & Thermal Engineering</h3><p>Engineering degree completed in 2021, with a foundation in mechanical systems, thermal processes and practical engineering analysis.</p></article><article><small>INDUSTRY EXPERIENCE</small><h3>Oilfield contracting</h3><p>Professional contracting experience associated with Dietsmann and SPOC. Interested in returning to oilfield engineering and operations work.</p></article><article><small>WORKING APPROACH</small><h3>Analyst and creator</h3><p>Focus on understanding complex systems, structuring ideas, comparing technical approaches and translating concepts into practical development paths.</p></article></div></section>
    <section className="profile-section profile-projects" id="projects"><p className="profile-eyebrow">02 / SELECTED TECHNOLOGY WORK</p><h2>Independent projects.<br/><em>Distinct identities.</em></h2><div className="profile-project-list">{projects.map((p,i)=><article key={p.name}><span>0{i+1}</span><div><h3>{p.name}</h3><small>{p.type}</small><p>{p.detail}</p></div><b>↗</b></article>)}</div></section>
    <section className="profile-section profile-focus"><p className="profile-eyebrow">03 / CURRENT DIRECTION</p><h2>Building at the intersection<br/><em>of engineering and intelligence.</em></h2><p>My current work explores how AI systems, knowledge infrastructure and independent services can work together while retaining clear identities, human control and verifiable capabilities. Research ideas and planned capabilities are distinguished from tested or commercially available products.</p></section>
    <section className="profile-contact" id="contact"><p className="profile-eyebrow">04 / PROFESSIONAL ENQUIRIES</p><h2>Open to meaningful<br/><em>professional connections.</em></h2><p>For engineering opportunities, project collaboration, technology licensing or partnership discussions.</p><a href="https://github.com/axali-sys" target="_blank" rel="noreferrer">Connect through GitHub ↗</a></section>
    <footer className="profile-footer"><span>© {new Date().getFullYear()} Azali Bol · PRO-FILE</span><a href="/">Axaliai infrastructure ↗</a></footer>
  </main>;
}