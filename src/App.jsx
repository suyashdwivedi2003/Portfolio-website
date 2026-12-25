import { useEffect, useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Menu,
  MoveUpRight,
  Upload,
  X,
} from 'lucide-react'
import heroPortrait from './assets/hero.jpeg'
import './App.css'

const projects = [
  {
    number: '01',
    title: 'HACC · CP platform',
    category: 'Platforms',
    description:
      'A competitive programming platform for students, with role-based tools, live contests, and a community discussion space.',
    stack: ['React', 'Express', 'Tailwind CSS'],
    metric: '45+ registered users',
    visual: 'contest',
  },
  {
    number: '02',
    title: 'Productivity analytics',
    category: 'Analytics',
    description:
      'A full-stack productivity app built around time-series insights, thoughtful MongoDB schemas, and a clear analytics dashboard.',
    stack: ['React', 'Node.js', 'MongoDB'],
    metric: 'Azure deployment',
    visual: 'analytics',
  },
  {
    number: '03',
    title: 'Dental clinic system',
    category: 'Platforms',
    description:
      'An appointment booking experience with JWT-secured APIs and containerized deployment for consistent environments.',
    stack: ['JavaScript', 'Node.js', 'Docker'],
    metric: 'Secure by design',
    visual: 'clinic',
  },
]

const skillGroups = [
  { label: 'Languages', items: ['C++', 'JavaScript', 'SQL'] },
  { label: 'Frontend', items: ['React', 'Hooks', 'Component systems'] },
  { label: 'Backend', items: ['Node.js', 'Express', 'REST APIs'] },
  { label: 'Data', items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Redis'] },
  { label: 'Tools', items: ['Git', 'Postman', 'Socket.IO'] },
  { label: 'Foundations', items: ['DSA', 'DBMS', 'Operating systems', 'OOP'] },
]

const achievements = [
  { number: '01', title: 'Technovate Hackathon · Runner-up', detail: '2nd place among 50+ teams at IIIT Naya Raipur.' },
  { number: '02', title: 'Competitive programming', detail: 'LeetCode Knight with 700+ problems solved; Codeforces Pupil; CodeChef 3 Star.' },
  { number: '03', title: 'Top 10 academically', detail: 'Ranked among 116 students at NIT Raipur.' },
]

const responsibilities = [
  {
    period: 'MAY 2026 — PRESENT',
    title: 'Convener, Placement Cell',
    organization: 'National Institute of Technology, Raipur',
    detail: 'Coordinating placement activities for 1,000+ students and connecting recruiters, students, and the Training & Placement Office. Managing outreach, pre-placement talks, interview schedules, recruitment logistics, and cross-department coordination.',
  },
  {
    period: '2024 — 2025',
    title: 'Cultural Executive',
    detail: 'Led a team of 6 to organize events for 300+ participants. Automated registrations with a web workflow to reduce manual workload.',
  },
]

function App() {
  const [portrait, setPortrait] = useState(heroPortrait)
  const [filter, setFilter] = useState('All')
  const [menuOpen, setMenuOpen] = useState(false)
  const lightningRef = useRef(null)
  const visibleProjects = filter === 'All'
    ? projects
    : projects.filter((project) => project.category === filter)

  function handlePortraitChange(event) {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => setPortrait(reader.result)
    reader.readAsDataURL(file)
  }

  useEffect(() => {
    const root = document.documentElement
    const canvas = lightningRef.current
    const context = canvas.getContext('2d')
    let progressFrame = 0
    let lightningFrame = 0
    let lastPoint = null
    let bolts = []

    function updateProgress() {
      cancelAnimationFrame(progressFrame)
      progressFrame = requestAnimationFrame(() => {
        const scrollableHeight = root.scrollHeight - window.innerHeight
        const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0
        root.style.setProperty('--scroll-progress', String(progress))
      })
    }

    function resizeCanvas() {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * pixelRatio
      canvas.height = window.innerHeight * pixelRatio
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    }

    function createBolt(start, end, createdAt) {
      const distance = Math.hypot(end.x - start.x, end.y - start.y)
      const segmentCount = Math.max(4, Math.min(12, Math.ceil(distance / 14)))
      const points = [start]

      for (let index = 1; index < segmentCount; index += 1) {
        const progress = index / segmentCount
        points.push({
          x: start.x + (end.x - start.x) * progress + (Math.random() - 0.5) * 22,
          y: start.y + (end.y - start.y) * progress + (Math.random() - 0.5) * 22,
        })
      }

      points.push(end)
      const branches = points.filter((_, index) => index > 1 && index < points.length - 2 && index % 3 === 0)
        .map((point) => ({
          start: point,
          end: {
            x: point.x + (Math.random() - 0.5) * 34,
            y: point.y + (Math.random() - 0.5) * 34,
          },
        }))

      return { points, branches, createdAt }
    }

    function drawBoltPath(points) {
      context.beginPath()
      context.moveTo(points[0].x, points[0].y)
      points.slice(1).forEach((point) => context.lineTo(point.x, point.y))
      context.stroke()
    }

    function renderLightning(timestamp) {
      context.clearRect(0, 0, window.innerWidth, window.innerHeight)
      bolts = bolts.filter((bolt) => timestamp - bolt.createdAt < 300)

      bolts.forEach((bolt) => {
        const opacity = 1 - (timestamp - bolt.createdAt) / 300
        context.globalAlpha = opacity
        context.lineCap = 'round'
        context.lineJoin = 'round'
        context.shadowColor = '#69dfff'
        context.shadowBlur = 18
        context.strokeStyle = '#66ddff'
        context.lineWidth = 2
        drawBoltPath(bolt.points)
        bolt.branches.forEach((branch) => drawBoltPath([branch.start, branch.end]))
        context.shadowBlur = 4
        context.strokeStyle = '#e0fbff'
        context.lineWidth = 0.8
        drawBoltPath(bolt.points)
      })

      context.globalAlpha = 1
      context.shadowBlur = 0
      lightningFrame = bolts.length ? requestAnimationFrame(renderLightning) : 0
    }

    function updateLightning(event) {
      if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const point = { x: event.clientX, y: event.clientY }
      if (lastPoint && Math.hypot(point.x - lastPoint.x, point.y - lastPoint.y) > 7) {
        bolts.push(createBolt(lastPoint, point, performance.now()))
        bolts = bolts.slice(-5)
        if (!lightningFrame) lightningFrame = requestAnimationFrame(renderLightning)
      }
      lastPoint = point
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('is-visible', entry.isIntersecting)
      })
    }, { threshold: 0.12 })

    document.querySelectorAll('.scroll-reveal').forEach((element) => observer.observe(element))
    resizeCanvas()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', resizeCanvas)
    window.addEventListener('resize', updateProgress)
    window.addEventListener('pointermove', updateLightning, { passive: true })
    updateProgress()

    return () => {
      cancelAnimationFrame(progressFrame)
      cancelAnimationFrame(lightningFrame)
      observer.disconnect()
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', resizeCanvas)
      window.removeEventListener('resize', updateProgress)
      window.removeEventListener('pointermove', updateLightning)
    }
  }, [])

  return (
    <div className="site-shell">
      <canvas className="lightning-canvas" ref={lightningRef} aria-hidden="true" />
      <div className="scroll-progress" aria-hidden="true" />
      <header className="topbar">
        <a className="brand-mark" href="#home" aria-label="Suyash Dwivedi, home">
          SD<span>.</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <a href="#work" onClick={() => setMenuOpen(false)}>Selected work</a>
          <a href="#stack" onClick={() => setMenuOpen(false)}>Stack</a>
          <a href="#recognition" onClick={() => setMenuOpen(false)}>Impact</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>
            Get in touch <ArrowUpRight size={14} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> SOFTWARE ENGINEERING · RAIPUR, IN
            </div>
            <h1>Suyash<br /><span>Dwivedi</span></h1>
            <p className="hero-intro">
              I’m , a developer building useful digital products across the stack.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore my work <ArrowDownRight size={16} /></a>
              <a className="text-link" href="/resume.pdf" download>Download résumé <ArrowDown size={15} /></a>
            </div>
            <div className="hero-footnote"><span>01 / 04</span><span>SCROLL TO EXPLORE</span></div>
          </div>

          <div className="hero-art" aria-label="Portrait panel">
            <div className="orbit orbit-outer" />
            <div className="orbit orbit-inner" />
            <div className="orbit-node node-top" />
            <div className="orbit-node node-side" />
            <div className="orbit-node node-bottom" />
            <div className="portrait-card">
              <div className="portrait-meta"><span>PROFILE / 001</span><span>SW · IN</span></div>
              <div className={portrait ? 'portrait-image has-image' : 'portrait-image'}>
                {portrait
                  ? <img src={portrait} alt="Portrait of Suyash Dwivedi" />
                  : <div className="portrait-placeholder"><span>SD</span><i>PORTRAIT<br />PENDING</i></div>}
              </div>
              <label className="portrait-upload">
                <Upload size={15} />
                <span>{portrait ? 'Change portrait' : 'Add your portrait'}</span>
                <input type="file" accept="image/*" onChange={handlePortraitChange} />
              </label>
              <div className="portrait-coordinate">21°15′N&nbsp; 81°38′E</div>
            </div>
            <div className="art-caption"><span>INDEPENDENT THINKING</span><span>▲ 21.25 / 81.63</span></div>
          </div>
          <div className="hero-index" aria-hidden="true">SD—26</div>
        </section>

        <section className="work-section section-wrap scroll-reveal" id="work">
          <div className="section-heading">
            <div><p className="section-kicker">A FEW THINGS I’VE MADE</p><h2>Selected work<span className="accent-dot">.</span></h2></div>
            <div className="project-filters" aria-label="Filter projects">
              {['All', 'Platforms', 'Analytics'].map((category) => (
                <button
                  className={filter === category ? 'filter-button is-active' : 'filter-button'}
                  key={category}
                  type="button"
                  aria-pressed={filter === category}
                  onClick={() => setFilter(category)}
                >{category}</button>
              ))}
            </div>
          </div>
          <div className="project-grid">
            {visibleProjects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className={`project-visual visual-${project.visual}`}>
                  <div className="visual-topline"><span>PROJECT / {project.number}</span><MoveUpRight size={16} /></div>
                  {project.visual === 'contest' && <div className="contest-preview"><span className="preview-label">LIVE CONTEST</span><strong>00:48:32</strong><div className="contest-bars"><i /><i /><i /><i /><i /><i /></div><div className="preview-row"><b>PROBLEM A</b><span>ACCEPTED</span></div><div className="preview-row"><b>PROBLEM B</b><span>IN REVIEW</span></div></div>}
                  {project.visual === 'analytics' && <div className="chart-preview"><div className="chart-value">7.4<span> hrs</span><small>FOCUS THIS WEEK</small></div><div className="chart-bars">{[35, 54, 43, 74, 58, 92, 68].map((height, index) => <i style={{ height: `${height}%` }} key={index} />)}</div><div className="chart-days"><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span></div></div>}
                  {project.visual === 'clinic' && <div className="clinic-preview"><div className="clinic-heading"><span>APPOINTMENTS</span><b>+ NEW</b></div><div className="clinic-date">WEDNESDAY <strong>18</strong> JUNE</div><div className="clinic-slot"><i />09:30 <span>Patient visit</span><b>CONFIRMED</b></div><div className="clinic-slot"><i />11:00 <span>Follow-up</span><b>CONFIRMED</b></div><div className="clinic-slot"><i />14:15 <span>Consultation</span><b>PENDING</b></div></div>}
                </div>
                <div className="project-info">
                  <div className="project-title-row"><span className="project-number">{project.number}</span><h3>{project.title}</h3><span className="project-metric">{project.metric}</span></div>
                  <p>{project.description}</p>
                  <div className="tag-row">{project.stack.map((item) => <span className="tech-tag" key={item}>{item}</span>)}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="timeline-section">
          <div className="section-wrap timeline-layout">
            <div className="timeline-heading scroll-reveal"><p className="section-kicker">HOW I LIKE TO WORK</p><h2>From spark<br />to <span>shipping.</span></h2></div>
            <div className="timeline-track">
              <article className="timeline-step scroll-reveal"><span className="timeline-node">01</span><div><p>01 / UNDERSTAND</p><h3>Find the real problem</h3><span>Listen first. Map the constraints. Get specific about who needs what.</span></div><span className="timeline-light" /></article>
              <article className="timeline-step scroll-reveal"><span className="timeline-node">02</span><div><p>02 / BUILD</p><h3>Make the useful thing</h3><span>Turn a clear idea into a working product, one considered decision at a time.</span></div><span className="timeline-light" /></article>
              <article className="timeline-step scroll-reveal"><span className="timeline-node">03</span><div><p>03 / REFINE</p><h3>Make it feel right</h3><span>Test the edges, improve the details, and leave the system easier to trust.</span></div><span className="timeline-light" /></article>
            </div>
          </div>
        </section>

        <section className="stack-section scroll-reveal" id="stack">
          <div className="section-wrap stack-layout">
            <div className="stack-intro"><p className="section-kicker">TOOLS OF THE TRADE</p><h2>Built to think.<br /><span>Made to work.</span></h2><p>Curious by default, methodical by practice. I like understanding a system all the way through, from the data model to the details on screen.</p></div>
            <div className="skill-list">{skillGroups.map((group, index) => <div className="skill-row" key={group.label}><span className="skill-index">0{index + 1}</span><h3>{group.label}</h3><div className="skill-items">{group.items.map((item) => <span key={item}>{item}</span>)}</div><ArrowUpRight className="skill-arrow" size={15} /></div>)}</div>
          </div>
        </section>

        <section className="credentials-section scroll-reveal" id="recognition">
          <div className="section-wrap credentials-layout">
            <section className="credentials-column" aria-labelledby="achievements-title">
              <p className="section-kicker">MILESTONES & MOMENTUM</p>
              <h2 id="achievements-title">Achievements<span className="accent-dot">.</span></h2>
              <div className="achievement-list">
                {achievements.map((achievement) => (
                  <article className="achievement-item" key={achievement.number}>
                    <span className="achievement-number">{achievement.number}</span>
                    <div><h3>{achievement.title}</h3><p>{achievement.detail}</p></div>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </article>
                ))}
              </div>
            </section>
            <section className="credentials-column responsibility-column" aria-labelledby="responsibilities-title">
              <p className="section-kicker">LEADERSHIP & COMMUNITY</p>
              <h2 id="responsibilities-title">Positions of responsibility<span className="accent-dot">.</span></h2>
              <div className="responsibility-list">
                {responsibilities.map((role) => (
                  <article className="responsibility-item" key={role.title}>
                    <p className="responsibility-period">{role.period}</p>
                    <h3>{role.title}</h3>
                    {role.organization && <span className="responsibility-org">{role.organization}</span>}
                    <p className="responsibility-detail">{role.detail}</p>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </section>

        <section className="about-section section-wrap scroll-reveal" id="about">
          <div className="about-label"><p className="section-kicker">A LITTLE CONTEXT</p><span>THE PERSON BEHIND THE PIXELS</span></div>
          <div className="about-content"><h2>Systems mindset.<br /><span>Human outcomes.</span></h2><p>I build full-stack products with an eye for the whole system: from data models and APIs to the details people interact with. My focus is on software that feels clear to use, dependable under the hood, and worth coming back to.</p><div className="education-line"><span>FOCUS</span><strong>Full-stack development</strong><span>Applications · APIs · data systems</span></div></div>
        </section>

        <section className="contact-section scroll-reveal" id="contact">
          <div className="section-wrap contact-wrap"><div><p className="section-kicker">HAVE SOMETHING IN MIND?</p><h2>Let’s build<br /><span>what’s next.</span></h2></div><a className="contact-link" href="mailto:">Start a conversation <ArrowUpRight size={18} /></a><div className="contact-bottom"><span>SUYASH DWIVEDI</span><span>RAIPUR, INDIA</span><a href="#home">BACK TO TOP ↑</a></div></div>
        </section>
      </main>
      <footer className="site-footer"><span>© SUYASH DWIVEDI</span><span>DESIGNED WITH INTENTION · BUILT WITH REACT</span><a href="#home">SD<span>.</span></a></footer>
    </div>
  )
}

export default App
