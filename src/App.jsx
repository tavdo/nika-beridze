import { useEffect, useRef, useState } from 'react'
import photo from './assets/photo.png'
import './App.css'

const GITHUB_URL = 'https://github.com/nikoloza28'
const EMAIL = 'bnika702@gmail.com'

const projects = [
  {
    title: 'პერსონალური პორტფოლიო',
    desc: 'სტატიკური პორტფოლიო საიტი, სადაც წარმოვაჩინე ჩემს უნარებსა და პროექტებს. ფოკუსი — სუფთა ლეიაუტი და თანამედროვე UI.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    color: '#f97316',
  },
  {
    title: 'Todo აპლიკაცია',
    desc: 'ინტერაქტიული დავალებების მენეჯერი React-ზე. დავალებების დამატება, რედაქტირება და localStorage-ში შენახვა.',
    tags: ['React', 'CSS', 'localStorage'],
    color: '#ff6a00',
  },
  {
    title: 'ბიზნეს ლენდინგი',
    desc: 'რესპონსიული ლენდინგ გვერდი ბიზნესისთვის — hero სექცია, სერვისები, კონტაქტის ფორმა და მობილური ოპტიმიზაცია.',
    tags: ['HTML', 'CSS', 'Responsive'],
    color: '#fb923c',
  },
  {
    title: 'ამინდის აპი',
    desc: 'რეალურ დროში ამინდის მონაცემების ჩვენება REST API-ს მეშვეობით. ქალაქის ძებნა და დინამიური UI.',
    tags: ['JavaScript', 'REST API', 'Fetch'],
    color: '#ea580c',
  },
]

const skills = [
  { name: 'HTML/CSS', percent: 80 },
  { name: 'JavaScript', percent: 75 },
  { name: 'React', percent: 70 },
  { name: 'Responsive Design', percent: 85 },
  { name: 'Git', percent: 65 },
  { name: 'REST API', percent: 60 },
]

const stats = [
  { label: 'SURVIVED', value: 0.9, suffix: ' YRS', decimal: true },
  { label: 'PROJECTS', value: 4, suffix: '', decimal: false },
  { label: 'CLIENTS', value: 4, suffix: '', decimal: false },
  { label: 'DELIVERY', value: 100, suffix: '%', decimal: false },
]

const testimonials = [
  {
    name: 'გიორგი მ.',
    role: 'სტარტაპის ფაუნდერი',
    text: 'ნიკამ სწრაფად და ხარისხიანად შექმნა ჩვენი ლენდინგი. კომუნიკაცია იდეალური იყო.',
    stars: 5,
  },
  {
    name: 'ანა ქ.',
    role: 'მარკეტინგ მენეჯერი',
    text: 'პორტფოლიო პროექტი ზუსტად ისე გამოვიდა, როგორც წარმოვიდგენი. რეკომენდაციას ვაძლევ.',
    stars: 5,
  },
  {
    name: 'დავით ბ.',
    role: 'ბიზნეს კონსულტანტი',
    text: 'Todo აპი ძალიან მოსახერხებელია. UI სუფთა და ინტუიტიურია.',
    stars: 5,
  },
  {
    name: 'მარიამ ს.',
    role: 'ფრილანსერი',
    text: 'ამინდის აპმა გადააჭარბა მოლოდინს — სწრაფი, ლამაზი და ფუნქციონალური.',
    stars: 5,
  },
]

const services = [
  { icon: '⚡', title: 'Front-End განვითარება', desc: 'სუფთა, მოდულური და მოვლადი კოდი React-სა და Vanilla JS-ზე.' },
  { icon: '📱', title: 'Responsive დიზაინი', desc: 'საიტები, რომლებიც იდეალურად მუშაობენ ყველა ეკრანზე.' },
  { icon: '🎯', title: 'Landing Page-ები', desc: 'კონვერსიაზე ორიენტირებული ლენდინგები ბიზნესისთვის.' },
  { icon: '🛠️', title: 'UI იმპლემენტაცია', desc: 'დიზაინის ზუსტი გადატანა კოდში — pixel-perfect მიდგომა.' },
]

const workExperience = [
  {
    period: '2024 — დღემდე',
    title: 'Front-End დეველოპერი',
    company: 'ფრილანსი & პერსონალური პროექტები',
    desc: '4 მზა პროექტის შექმნა — პორტფოლიო, Todo აპი, ბიზნეს ლენდინგი და ამინდის აპლიკაცია.',
  },
  {
    period: '2024',
    title: 'დამწყები Front-End დეველოპერი',
    company: 'სწავლა & პრაქტიკა',
    desc: 'HTML, CSS, JavaScript და React-ის სწავლა. რეალური პროექტების განხორციელება და კლიენტებთან თანამშრომლობა.',
  },
]

function useScrollNav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return scrolled
}

function useInView(ref, threshold = 0.3) {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.unobserve(el)
        }
      },
      { threshold }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [ref, threshold])

  return inView
}

function useCounter(target, active, duration = 1500, decimal = false) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!active) return

    let start = 0
    const startTime = performance.now()

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = start + (target - start) * eased

      setCount(decimal ? Math.round(current * 10) / 10 : Math.floor(current))

      if (progress < 1) requestAnimationFrame(tick)
      else setCount(target)
    }

    requestAnimationFrame(tick)
  }, [target, active, duration, decimal])

  return count
}

function StatItem({ stat, active }) {
  const count = useCounter(stat.value, active, 1500, stat.decimal)

  return (
    <div className="stat-card card-brackets">
      <span className="stat-label">[{stat.label}]</span>
      <span className="stat-value">
        {stat.decimal ? count.toFixed(1) : count}
        {stat.suffix}
      </span>
    </div>
  )
}

function SkillBar({ skill, active }) {
  const filled = Math.round(skill.percent / 10)
  const blocks = '█'.repeat(filled) + '░'.repeat(10 - filled)

  return (
    <div className="skill-item">
      <div className="skill-header">
        <span className="skill-name">
          {skill.name} <span className="skill-blocks">{blocks}</span>
        </span>
        <span className="skill-percent">{skill.percent}%</span>
      </div>
      <div className="skill-track">
        <div
          className="skill-fill"
          style={{ width: active ? `${skill.percent}%` : '0%' }}
        />
      </div>
    </div>
  )
}

function ProjectMockup({ color, title }) {
  return (
    <div className="project-mockup" style={{ '--mockup-accent': color }}>
      <div className="mockup-bar">
        <span className="mockup-dot" />
        <span className="mockup-dot" />
        <span className="mockup-dot" />
      </div>
      <div className="mockup-body">
        <div className="mockup-line mockup-line--wide" />
        <div className="mockup-line" />
        <div className="mockup-line" />
        <div className="mockup-block" />
        <span className="mockup-label">{title}</span>
      </div>
    </div>
  )
}

function Stars({ count }) {
  return (
    <span className="stars" aria-label={`${count} ვარსკვლავი`}>
      {'★'.repeat(count)}
      {'☆'.repeat(5 - count)}
    </span>
  )
}

export default function App() {
  const scrolled = useScrollNav()
  const statsRef = useRef(null)
  const skillsRef = useRef(null)
  const statsActive = useInView(statsRef)
  const skillsActive = useInView(skillsRef)

  return (
    <div className="app">
      <div className="texture-overlay" aria-hidden="true" />
      <div className="scanlines" aria-hidden="true" />

      <nav className={`nav ${scrolled ? 'nav-scrolled' : ''}`}>
        <a href="#" className="nav-logo">
          [NIKA.DEV]
        </a>
        <ul className="nav-menu">
          <li><a href="#">მთავარი</a></li>
          <li><a href="#skills">უნარები</a></li>
          <li><a href="#projects">პროექტები</a></li>
        </ul>
      </nav>

      <section className="hero" id="hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-content">
          <div className="hero-text">
            <span className="badge badge-drop">📍 DROP ZONE: FRONT-END</span>
            <span className="badge badge-winner">#1 WINNER</span>
            <h1>ნიკა ბერიძე</h1>
            <p className="hero-role">დამწყები Front-End დეველოპერი</p>
            <p className="hero-desc">
              ვქმნი სუფთა, რესპონსიულ და ფუნქციონალურ ვებ გამოცდილებებს.
              0.9 წლის გამოცდილება, 4 მზა პროექტი და 4 კმაყოფილი კლიენტი.
            </p>
            <div className="hero-badges">
              <span className="badge badge-zone">ZONE CLOSING IN...</span>
              <span className="badge badge-chicken">CHICKEN DINNER 🍗</span>
            </div>
            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                პროექტების ნახვა
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                GitHub ↗
              </a>
            </div>
          </div>
          <div className="hero-avatar-wrap">
            <img
              src={photo}
              alt="ნიკა ბერიძე"
              className="hero-avatar"
            />
          </div>
        </div>
      </section>

      <section id="work" className="section">
        <div className="section-inner">
          <h2 className="section-title">სამუშაო გამოცდილება</h2>
          <p className="section-subtitle">[MATCHES WON: 4]</p>
          <div className="work-grid">
            {workExperience.map((job) => (
              <article key={job.title} className="work-card card-brackets">
                <span className="work-period">{job.period}</span>
                <h3>{job.title}</h3>
                <p className="work-company">{job.company}</p>
                <p className="work-desc">{job.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="divider-section">
        <p>&ldquo;კოდი ვწერ, როგორც zone-ს ვიჭერ — ბოლო წამამდე.&rdquo;</p>
      </div>

      <section id="projects" className="section">
        <div className="section-inner">
          <h2 className="section-title">პროექტები</h2>
          <p className="section-subtitle">4 მზა პროექტი</p>
          <div className="projects-list">
            {projects.map((project, i) => (
              <article
                key={project.title}
                className={`project-card card-brackets ${i % 2 === 1 ? 'project-card--reverse' : ''}`}
              >
                <ProjectMockup color={project.color} title={project.title} />
                <div className="project-info">
                  <h3>{project.title}</h3>
                  <p>{project.desc}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    GitHub ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="section" ref={skillsRef}>
        <div className="section-inner">
          <h2 className="section-title">უნარები</h2>
          <p className="section-subtitle">ტექნიკური სტეკი</p>
          <div className="skills-grid card-brackets">
            {skills.map((skill) => (
              <SkillBar key={skill.name} skill={skill} active={skillsActive} />
            ))}
          </div>
        </div>
      </section>

      <section id="stats" className="section" ref={statsRef}>
        <div className="section-inner">
          <h2 className="section-title">სტატისტიკა</h2>
          <p className="section-subtitle">[SURVIVED: 0.9 YRS]</p>
          <div className="stats-grid">
            {stats.map((stat) => (
              <StatItem key={stat.label} stat={stat} active={statsActive} />
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="section">
        <div className="section-inner">
          <h2 className="section-title">კლიენტების შეფასება</h2>
          <p className="section-subtitle">4 კმაყოფილი კლიენტი</p>
          <div className="testimonials-grid">
            {testimonials.map((t) => (
              <article key={t.name} className="testimonial-card card-brackets">
                <Stars count={t.stars} />
                <p className="testimonial-text">&ldquo;{t.text}&rdquo;</p>
                <div className="testimonial-author">
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="section">
        <div className="section-inner">
          <h2 className="section-title">სერვისები</h2>
          <p className="section-subtitle">რას გთავაზობთ</p>
          <div className="services-grid">
            {services.map((s) => (
              <article key={s.title} className="service-card card-brackets">
                <span className="service-icon">{s.icon}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="section-inner">
          <h2 className="section-title">კონტაქტი</h2>
          <div className="contact-terminal card-brackets">
            <p><span className="terminal-prompt">$</span> whoami</p>
            <p className="terminal-output">nika_beridze — front_end_dev</p>
            <p><span className="terminal-prompt">$</span> cat contact.txt</p>
            <p className="terminal-output">
              email:{' '}
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
            <p className="terminal-output">
              github:{' '}
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                @nikoloza28
              </a>
            </p>
            <p><span className="terminal-prompt">$</span> <span className="terminal-cursor">_</span></p>
          </div>
        </div>
      </section>

      <footer>
        // WINNER WINNER — ნიკა ბერიძე © 2025
      </footer>
    </div>
  )
}
