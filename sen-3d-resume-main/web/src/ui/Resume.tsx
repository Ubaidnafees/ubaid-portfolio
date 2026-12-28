import { motion } from 'framer-motion'
import { FOCUS_POINTS } from '../data/focusPoints'

function YouTubeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12Z" />
    </svg>
  )
}

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

interface ResumeLink {
  label: string
  href: string
  icon?: 'youtube' | 'instagram'
}

interface ResumeEntry {
  period: string
  place: string
  role?: string
  logo?: { src: string; alt: string }
  points?: string[]
  links?: ResumeLink[]
}

const RESUME: { title: string; entries: ResumeEntry[] } = {
  title: 'Résumé',
  entries: [
    {
      period: '2025 – Now',
      place: 'University of Sindh',
      role: 'B.S. in Software Engineering',
    },
    {
      period: '2024 – 2025',
      place: "America's Nostalgia",
      role: 'Video Editor',
      logo: { src: `${import.meta.env.BASE_URL}images/americas-nostalgia.jpg`, alt: "America's Nostalgia" },
      points: ['100+ videos edited', 'Handled full video production including audio generation'],
      links: [{ label: "America's Nostalgia", href: 'https://www.youtube.com/@America-Nostalgia', icon: 'youtube' }],
    },
    {
      period: '2025 – 2026',
      place: 'Wumbo',
      role: 'Video Editor',
      logo: { src: `${import.meta.env.BASE_URL}images/wumbo.jpg`, alt: 'Wumbo' },
      points: ['50+ videos edited'],
      links: [{ label: 'Wumbo', href: 'https://www.youtube.com/@Wumbo3/', icon: 'youtube' }],
    },
    {
      period: '2026 – Now',
      place: 'Gaming Content Creator',
      points: ['Creating gaming content under my own channel'],
      links: [
        { label: 'Instagram', href: '#', icon: 'instagram' },
        { label: 'YouTube', href: '#', icon: 'youtube' },
      ],
    },
    {
      period: '2026',
      place: 'Collaboration — ShavGame',
      role: 'Video Editor',
      points: ['Worked with gaming creator Shabbir Jafri on channel content'],
      links: [{ label: 'ShavGame', href: 'https://www.youtube.com/@Shavgame', icon: 'youtube' }],
    },
  ],
}

const POINT_ORDER = FOCUS_POINTS

const EASE = [0.22, 1, 0.36, 1]
const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
}
const itemV = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

function LinkIcon({ icon }: { icon?: 'youtube' | 'instagram' }) {
  if (icon === 'youtube') return <YouTubeIcon className="tl-link-icon" />
  if (icon === 'instagram') return <InstagramIcon className="tl-link-icon" />
  return null
}

function Entry({ entry, index }: { entry: ResumeEntry; index: number }) {
  return (
    <motion.div
      className="tl-entry"
      data-point={POINT_ORDER[index]}
      variants={containerV}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
    >
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      <div className="tl-body">
        <motion.div className="tl-period" variants={itemV}>
          {entry.period}
        </motion.div>
        <motion.div className="tl-head" variants={itemV}>
          {entry.logo && (
            <span className="tl-logo-chip">
              <img src={entry.logo.src} alt={entry.logo.alt} loading="lazy" />
            </span>
          )}
          <h3 className="tl-place">{entry.place}</h3>
        </motion.div>
        {entry.role && (
          <motion.div className="tl-role" variants={itemV}>
            {entry.role}
          </motion.div>
        )}
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </motion.ul>
        )}
        {entry.links && (
          <motion.div className="tl-logos" variants={itemV}>
            {entry.links.map((l, i) => (
              <a
                key={i}
                className="tl-logo"
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={l.label}
                title={l.label}
              >
                <LinkIcon icon={l.icon} />
              </a>
            ))}
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

export default function Resume({ lang }: { lang: 'en' }) {
  const data = RESUME
  return (
    <section className="resume" lang={lang}>
      <motion.h2
        className="resume-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {data.title}
      </motion.h2>
      <div className="timeline">
        {data.entries.map((e, i) => (
          <Entry key={i} entry={e} index={i} />
        ))}
      </div>
    </section>
  )
}