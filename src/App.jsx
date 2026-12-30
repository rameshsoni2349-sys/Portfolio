import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import ResumeModal from './components/ResumeModal'
import {
  EDUCATION,
  LANGUAGES,
  NAV_ITEMS,
  PROFILE,
  PROJECTS,
  RESUME_DOWNLOAD_NAME,
  RESUME_URL,
  SKILL_GROUPS,
  SOFT_SKILLS,
} from './data/resumeData'
import './App.css'

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light'
    return document.documentElement.getAttribute('data-theme') || 'light'
  })
  const [activeSection, setActiveSection] = useState('about')
  const [showResume, setShowResume] = useState(false)
  const [copied, setCopied] = useState('')
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [formStatus, setFormStatus] = useState({ type: '', message: '' })

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark')
    } else {
      document.documentElement.removeAttribute('data-theme')
    }
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // ignore storage errors
    }
  }, [theme])

  useEffect(() => {
    function onScroll() {
      const marker = window.scrollY + 140
      let current = NAV_ITEMS[0].id
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id)
        if (el && el.offsetTop <= marker) {
          current = item.id
        }
      }
      setActiveSection(current)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function toggleTheme() {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  async function copyValue(value, key) {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(key)
      window.setTimeout(() => setCopied(''), 1800)
    } catch {
      setCopied('')
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setFormStatus({ type: 'loading', message: 'Sending message...' })

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Unable to send your message.')
      }

      setForm({ name: '', email: '', message: '' })
      setFormStatus({ type: 'success', message: 'Message sent successfully.' })
    } catch (error) {
      setFormStatus({
        type: 'error',
        message: error instanceof Error ? error.message : 'Unable to send your message.',
      })
    }
  }

  return (
    <div id="top" className="page">
      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenResume={() => setShowResume(true)}
      />

      <main className="main">
        {/* Hero */}
        <section className="hero-section">
          <div className="container">
            <div className="hero-inner">
              <p className="hero-meta">
                <span>{PROFILE.location}</span>
                {PROFILE.status && (
                  <>
                    <span className="dot" aria-hidden="true">·</span>
                    <span>{PROFILE.status}</span>
                  </>
                )}
              </p>

              <h1>{PROFILE.fullName}</h1>
              <p className="hero-role">{PROFILE.role}</p>
              <p className="hero-tagline">{PROFILE.tagline}</p>

              <div className="hero-actions">
                <a
                  href={RESUME_URL}
                  download={RESUME_DOWNLOAD_NAME}
                  className="btn btn-primary"
                >
                  Download Resume (PDF)
                </a>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowResume(true)}
                >
                  Preview PDF
                </button>
                <a href="#contact" className="btn btn-ghost">
                  Get in touch →
                </a>
              </div>

              <div className="hero-links">
                <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                <span className="dot" aria-hidden="true">·</span>
                <a href={PROFILE.phoneHref}>{PROFILE.phone}</a>
                {PROFILE.githubUrl && (
                  <>
                    <span className="dot" aria-hidden="true">·</span>
                    <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer">
                      GitHub
                    </a>
                  </>
                )}
                {PROFILE.linkedinUrl && (
                  <>
                    <span className="dot" aria-hidden="true">·</span>
                    <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer">
                      LinkedIn
                    </a>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="band band-surface">
          <div className="container">
            <div className="section-head">
              <span className="section-label">About</span>
              <h2>Background &amp; Focus</h2>
            </div>

            <div className="prose">
              {PROFILE.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="facts-bar">
              <div className="fact">
                <span className="fact-label">Academic Standing</span>
                <span className="fact-value">SGPA 8.64 / 10</span>
              </div>
              <div className="fact">
                <span className="fact-label">Program</span>
                <span className="fact-value">B.Sc. CS (5th Sem)</span>
              </div>
              <div className="fact">
                <span className="fact-label">Languages</span>
                <span className="fact-value">
                  {LANGUAGES.map((l) => `${l.name} (${l.level})`).join(' · ')}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="band">
          <div className="container">
            <div className="section-head">
              <span className="section-label">Projects</span>
              <h2>Selected Work</h2>
            </div>

            {PROJECTS.map((project) => (
              <article key={project.name} className="project-card">
                <div className="project-head">
                  <div>
                    <p className="project-type">{project.type}</p>
                    <h3>{project.name}</h3>
                  </div>

                  {(project.liveUrl || project.sourceUrl) && (
                    <div className="project-head-links">
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noreferrer">
                          Live App ↗
                        </a>
                      )}
                      {project.sourceUrl && (
                        <a href={project.sourceUrl} target="_blank" rel="noreferrer">
                          GitHub ↗
                        </a>
                      )}
                    </div>
                  )}
                </div>

                <p className="project-summary">{project.summary}</p>

                <dl className="project-meta-grid">
                  {project.meta.map((entry) => (
                    <div key={entry.label}>
                      <dt>{entry.label}</dt>
                      <dd>{entry.value}</dd>
                    </div>
                  ))}
                </dl>

                <ul className="project-points">
                  {project.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <div className="project-footer">
                  <div className="tag-list">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  {!project.liveUrl && !project.sourceUrl && (
                    <span className="project-note">
                      Hosted on Streamlit Cloud · Source on GitHub
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Technical Stack */}
        <section id="skills" className="band band-surface">
          <div className="container">
            <div className="section-head">
              <span className="section-label">Technical Stack</span>
              <h2>Tools &amp; Technologies</h2>
            </div>

            <div className="skills-columns">
              {SKILL_GROUPS.map((group) => (
                <div key={group.heading} className="skill-group">
                  <h3 className="group-heading">{group.heading}</h3>
                  <div className="skill-list">
                    {group.rows.map((row) => (
                      <div key={row.label} className="skill-row">
                        <span className="skill-label">{row.label}</span>
                        <div className="tag-list">
                          {row.items.map((item) => (
                            <span key={item} className="tag">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="soft-skills-row">
              <span className="skill-label">Working Style</span>
              <p>{SOFT_SKILLS.join(' · ')}</p>
            </div>
          </div>
        </section>

        {/* Education */}
        <section id="education" className="band">
          <div className="container">
            <div className="section-head">
              <span className="section-label">Education</span>
              <h2>Academic Background</h2>
            </div>

            <div className="edu-list">
              {EDUCATION.map((item) => (
                <article key={item.school} className="edu-row">
                  <div className="edu-main">
                    <h3>{item.school}</h3>
                    <p className="edu-degree">{item.degree}</p>
                    <p className="edu-loc">{item.location}</p>
                  </div>
                  <div className="edu-aside">
                    <span className="edu-period">{item.period}</span>
                    {item.score && <span className="edu-score">{item.score}</span>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="band band-surface">
          <div className="container">
            <div className="section-head">
              <span className="section-label">Contact</span>
              <h2>Get in Touch</h2>
            </div>

            <div className="contact-layout">
              <div className="contact-info">
                <p className="contact-intro">
                  Interested in connecting about DevOps internships, containerization, or cloud projects? Reach out directly or send a short note.
                </p>

                <div className="contact-stack">
                  <div className="contact-detail">
                    <span className="detail-label">Email</span>
                    <div className="detail-value-row">
                      <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                      <button
                        type="button"
                        className="mini-btn"
                        onClick={() => copyValue(PROFILE.email, 'email')}
                      >
                        {copied === 'email' ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  </div>

                  <div className="contact-detail">
                    <span className="detail-label">Phone</span>
                    <div className="detail-value-row">
                      <a href={PROFILE.phoneHref}>{PROFILE.phone}</a>
                      <button
                        type="button"
                        className="mini-btn"
                        onClick={() => copyValue(PROFILE.phone, 'phone')}
                      >
                        {copied === 'phone' ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  </div>

                  <div className="contact-detail">
                    <span className="detail-label">Location</span>
                    <div className="detail-value-row">
                      <span>{PROFILE.location}</span>
                    </div>
                  </div>
                </div>
              </div>

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-grid">
                  <label className="field">
                    <span>Name</span>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </label>
                  <label className="field">
                    <span>Email</span>
                    <input
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </label>
                </div>
                <label className="field">
                  <span>Message</span>
                  <textarea
                    rows="4"
                    required
                    placeholder="Share a bit about the role or team..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </label>
                <div className="form-footer">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={formStatus.type === 'loading'}
                  >
                    {formStatus.type === 'loading' ? 'Sending...' : 'Send Message'}
                  </button>
                  {formStatus.message && (
                    <span className={`form-hint form-status-${formStatus.type}`}>
                      {formStatus.message}
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-left">
            <strong>{PROFILE.fullName}</strong>
            <span className="dot" aria-hidden="true">·</span>
            <span>© {new Date().getFullYear()} · {PROFILE.location}</span>
          </div>

          <div className="footer-links">
            {NAV_ITEMS.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
            <a href={RESUME_URL} download={RESUME_DOWNLOAD_NAME}>
              Resume PDF
            </a>
            <a href="#top">Top ↑</a>
          </div>
        </div>
      </footer>

      <ResumeModal isOpen={showResume} onClose={() => setShowResume(false)} />
    </div>
  )
}

