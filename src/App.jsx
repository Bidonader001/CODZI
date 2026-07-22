import Grainient from "./assets/Grainient";
import './App.css'

const services = [
  { label: "Custom Software", desc: "ERP, CRM, HR systems, and internal dashboards built around your exact workflow." },
  { label: "SaaS Products", desc: "Multi-tenant platforms with billing, auth, and analytics — from idea to launch." },
  { label: "AI Solutions", desc: "Computer vision, OCR, predictive analytics, and automation that removes manual work." },
  { label: "Maintenance & Growth", desc: "Already have a working product? We maintain it, fix what's slowing it down, and keep building new features as your business grows." },
]
const projects = [
  { name: "Taswera ERP", tag: "Photography business management", desc: "Orders, employees, commissions, and inventory in one dashboard.", image: "taswera-logo.jpg" },
  { name: "AbsenceLess", tag: "Smart attendance platform", desc: "QR, GPS, and device verification for fraud-free attendance tracking.", image: "WhatsApp Image 2026-07-21 at 2.50.40 PM.jpeg" },
]

const stack = ["React", "Next.js", "Python", "FastAPI", "PostgreSQL", "Docker", "TensorFlow", "OpenCV","Typescript","FLask","c++"]

const team = [
  { name: "Abdelrahman Nader", role: "CEO & Founder", photo: "WhatsApp Image 2026-07-21 at 9.53.46 PM.jpeg" },
  { name: "Ali Emad", role: "CTO & Co-Founder", photo: "WhatsApp Image 2026-07-21 at 9.08.54 PM.jpeg" },
  { name: "Lujin Nabil", role: "Chief Marketing Officer", photo: "WhatsApp Image 2026-07-21 at 7.32.51 PM.jpeg" },
  { name: "Mahmoud Mohamed", role: "Legal Advisor", photo: "WhatsApp Image 2026-07-20 at 10.01.39 PM.jpeg" },
]
function App() {
  return (
    <>
      <div className="hero-frame">
        <Grainient
          color1="#F97316"
          color2="#000000"
          color3="#b64a17"
          timeSpeed={0.25}
          colorBalance={-0.18}
          warpStrength={1}
          warpFrequency={9.5}
          warpSpeed={2}
          warpAmplitude={50}
          blendAngle={0}
          blendSoftness={0}
          rotationAmount={500}
          noiseScale={2}
          grainAmount={0.1}
          grainScale={8}
          grainAnimated={false}
          contrast={1.5}
          gamma={1}
          saturation={1}
          centerX={0}
          centerY={0}
          zoom={0.9}
        />

        <div className="wordmark">CODAI<span></span></div>

        <div className="hero-copy">
          <h1>Building smarter<br />software. Faster.</h1>
          <p className="hero-sub">Custom software · SaaS · AI — built in Cairo, for businesses everywhere.</p>
        </div>

        <div className="scroll-cue">scroll <span>↓</span></div>
      </div>

      <main className="page">
        <section className="about">
          <span className="eyebrow">About</span>
          <p className="lead">
            CODAI  builds custom software, SaaS products, ERP systems, and AI-powered
            applications for businesses across the Middle East. Technology should
            simplify business,maintain and growing ready made solutions ,  not complicate it — so every product we ship is built
            around how our clients actually work, not a template.
          </p>
        </section>

        <section className="services">
          <span className="eyebrow">What we do</span>
          <div className="service-grid">
            {services.map(s => (
              <div className="service-card" key={s.label}>
                <h3>{s.label}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="projects">
          <span className="eyebrow">Featured work</span>
          <div className="project-grid">
            {projects.map(p => (
              <div className="project-card" key={p.name}>
  <img src={p.image} alt={p.name} className="project-shot" />
  <h3>{p.name}</h3>
  <span className="project-tag">{p.tag}</span>
  <p>{p.desc}</p>
</div>
            ))}
          </div>
        </section>

        <section className="stack">
          <span className="eyebrow">Stack</span>
          <div className="chip-row">
            {stack.map(t => <span className="chip" key={t}>{t}</span>)}
          </div>
        </section>

        <section className="team">
          <span className="eyebrow">Team</span>
          <div className="team-grid">
            {team.map(m => (
              <div className="team-member" key={m.name}>
  <img src={m.photo} alt={m.name} className="team-photo" />
  <h4>{m.name}</h4>
  <span>{m.role}</span>
</div>
            ))}
          </div>
        </section>

        <footer className="contact">
          <div className="wordmark small">CODAI<span>AI</span></div>
          <div className="contact-links">
            <a href="mailto:bido.nader@gmail.com">bido.nader@gmail.com</a>
            <a href="tel:+201271060117">+20 127 106 0117</a>
            <a href="https://instagram.com/CODAI_eg" target="_blank" rel="noreferrer">@CODAI_eg</a>
          </div>
          <p className="copyright">SIMPLER . EASIER . FASTER  — CODAI, 2026.</p>
        </footer>
      </main>
    </>
  )
}

export default App