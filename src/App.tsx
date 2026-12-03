import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion as useMotionReduced,
  useSpring,
} from 'framer-motion';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { LanguageProvider, LANGS, useLanguage, useReducedMotion } from '@/i18n/LanguageContext';
import {
  BookIcon,
  ClimbingIcon,
  DanceIcon,
  FilmIcon,
  HeartHandIcon,
  MedalIcon,
  PaletteIcon,
  QuizIcon,
  SwimIcon,
  TicketIcon,
  YogaIcon,
} from '@/components/icons';

type IconComponent = (props: React.SVGProps<SVGSVGElement>) => React.ReactNode;
type ProjectKey = 'tickets' | 'quiz';
type StatusKey = 'current' | 'previous' | 'earlier';
type PlaceKey = '1st' | '2nd' | '3rd' | 'volunteer' | 'participant';

type EducationItem = {
  status: StatusKey;
  title: string;
  detail: string;
  place: string;
};

type AchievementItem = {
  place: PlaceKey;
  event: string;
  year: number;
};

type PlanItem = {
  label: string;
  title: string;
  items: string[];
};

const sectionIds = ['about', 'education', 'achievements', 'projects', 'interests', 'plans', 'contact'] as const;

function playClickSound() {
  if (typeof window === 'undefined') return;
  const AudioContextClass = window.AudioContext ||
    (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextClass) return;
  const context = new AudioContextClass();
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(520, context.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(760, context.currentTime + 0.08);
  gain.gain.setValueAtTime(0.0001, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.035, context.currentTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.11);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + 0.12);
  oscillator.addEventListener('ended', () => void context.close());
}

function useGameAction() {
  return () => playClickSound();
}

function CursorGlow() {
  const reduced = useMotionReduced();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const smoothX = useSpring(x, { stiffness: 520, damping: 42, mass: 0.45 });
  const smoothY = useSpring(y, { stiffness: 520, damping: 42, mass: 0.45 });

  useEffect(() => {
    if (reduced) return;
    const move = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [reduced, x, y]);

  if (reduced) return null;
  return (
    <motion.div
      aria-hidden="true"
      className="cursor-glow"
      style={{ x: smoothX, y: smoothY }}
    />
  );
}

function GlassButton({
  children,
  onClick,
  href,
  className = '',
  type = 'button',
  ariaLabel,
}: {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
  type?: 'button' | 'submit';
  ariaLabel?: string;
}) {
  const action = useGameAction();
  const classes = `game-button ${className}`;
  const handleClick = () => {
    action();
    onClick?.();
  };
  if (href) {
    return (
      <a className={classes} href={href} onClick={handleClick} aria-label={ariaLabel}>
        <span>{children}</span>
      </a>
    );
  }
  return (
    <button className={classes} type={type} onClick={handleClick} aria-label={ariaLabel}>
      <span>{children}</span>
    </button>
  );
}

function SectionHeader({ stage, title, lead }: { stage: string; title: string; lead: string }) {
  const { t } = useLanguage();
  return (
    <div className="section-heading">
      <div className="stage-label">
        <span>{t('ui.stage')} {stage}</span>
        <span className="stage-line" aria-hidden="true" />
        <span>{t('ui.level')} {stage}</span>
      </div>
      <h2>{title}</h2>
      <p>{lead}</p>
    </div>
  );
}

function Navbar() {
  const { t, lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const action = useGameAction();
  const links = sectionIds.map((id) => ({ id, label: t(`nav.${id}`) }));
  const jump = (id: string) => {
    action();
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="hud-nav">
      <div className="hud-brand">
        <a href="#top" aria-label={t('meta.name')} onClick={action}>
          <span className="brand-mark">AE</span>
          <span className="brand-copy">
            <strong>{t('ui.footerMark')}</strong>
            <small>{t('ui.system')}</small>
          </span>
        </a>
        <span className="online-dot" aria-label={t('ui.online')} />
      </div>

      <nav className={`hud-links ${open ? 'is-open' : ''}`} aria-label={t('ui.menu')}>
        {links.map((link) => (
          <button key={link.id} type="button" onClick={() => jump(link.id)}>
            <span className="nav-index">{String(sectionIds.indexOf(link.id) + 1).padStart(2, '0')}</span>
            {link.label}
          </button>
        ))}
      </nav>

      <div className="hud-controls">
        <div className="language-console" role="group" aria-label={t('ui.selectLanguage')}>
          {LANGS.map((item) => (
            <button
              key={item.code}
              type="button"
              lang={item.htmlLang}
              aria-pressed={item.code === lang}
              onClick={() => {
                action();
                setLang(item.code);
              }}
              className={item.code === lang ? 'is-active' : ''}
            >
              {item.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-label={t('ui.menu')}
          onClick={() => {
            action();
            setOpen((value) => !value);
          }}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

function Hero() {
  const { t, tr, langEpoch, lang } = useLanguage();
  const reduced = useReducedMotion();
  const action = useGameAction();
  const name = tr<string>('meta.name');
  const enter = () => document.getElementById('about')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  return (
    <section id="top" className="hero-stage stage-shell">
      <div className="hero-orbit orbit-one" aria-hidden="true" />
      <div className="hero-orbit orbit-two" aria-hidden="true" />
      <div className="hero-content content-wrap">
        <motion.div
          initial={{ opacity: 0, y: reduced ? 0 : 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="hero-kicker"
        >
          <span className="pulse-ring" />
          {t('hero.eyebrow')}
        </motion.div>
        <motion.h1
          key={`${lang}-${langEpoch}`}
          initial={{ opacity: 0, y: reduced ? 0 : 24, filter: reduced ? 'none' : 'blur(12px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.9, delay: 0.12 }}
          lang={lang}
          className="holo-name"
        >
          <span>{name}</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="hero-subtitle"
        >
          {t('hero.subtitle')}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: reduced ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="hero-meta"
        >
          <span>{t('hero.university')}</span>
          <span className="meta-separator" aria-hidden="true">/</span>
          <span>{t('hero.city')}</span>
        </motion.div>
        <div className="hero-actions">
          <GlassButton onClick={() => { action(); enter(); }} className="primary-button">
            {t('ui.enter')}
          </GlassButton>
          <span className="hero-hint">{t('hero.hint')}</span>
        </div>
      </div>
      <div className="hero-footer content-wrap">
        <span>{t('ui.location')}</span>
        <span className="hero-line" aria-hidden="true" />
        <span>{t('hero.tagline')}</span>
        <span>{t('ui.year')}</span>
      </div>
    </section>
  );
}

function About() {
  const { t } = useLanguage();
  const stats = ['major', 'languages', 'base'] as const;
  return (
    <section id="about" className="stage-shell content-wrap section-stage">
      <SectionHeader stage={t('about.stage')} title={t('about.title')} lead={t('about.lead')} />
      <div className="about-grid">
        <motion.div className="glass-card about-card" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }}>
          <span className="card-corner" aria-hidden="true">{t('ui.profile')}</span>
          <p className="about-lead">{t('about.lead')}</p>
          <div className="about-copy">
            <p>{t('about.body1')}</p>
            <p>{t('about.body2')}</p>
          </div>
        </motion.div>
        <div className="stats-stack">
          {stats.map((key, index) => (
            <motion.div key={key} className="stat-card glass-card" initial={{ opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ delay: index * 0.08 }}>
              <span>{t(`about.stats.${key}`)}</span>
              <strong>{t(`about.stats.${key}Value`)}</strong>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Education() {
  const { t, tr } = useLanguage();
  const items = tr<EducationItem[]>('education.items');
  return (
    <section id="education" className="stage-shell content-wrap section-stage">
      <SectionHeader stage={t('education.stage')} title={t('education.title')} lead={t('education.lead')} />
      <div className="quest-map glass-card">
        <div className="map-grid" aria-hidden="true" />
        <div className="quest-line" aria-hidden="true" />
        <ol className="quest-list">
          {items.map((item, index) => (
            <motion.li key={item.title} initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.12 }}>
              <span className={`quest-node ${item.status}`} aria-hidden="true"><span>{String(index + 1).padStart(2, '0')}</span></span>
              <div className="quest-copy">
                <div className="quest-status">{t(`ui.${item.status}`)}</div>
                <h3>{item.title}</h3>
                <p>{item.detail}{item.place ? ` · ${item.place}` : ''}</p>
              </div>
              <span className="quest-xp">+{(index + 1) * 25} XP</span>
            </motion.li>
          ))}
        </ol>
        <p className="map-note">{t('education.note')}</p>
      </div>
    </section>
  );
}

const achievementIcons: Record<string, IconComponent> = {
  regionalPhysics: MedalIcon,
  regionalMath: MedalIcon,
  districtPhysics: MedalIcon,
  marathon: HeartHandIcon,
  dance: DanceIcon,
};

const achievementColors: Record<PlaceKey, string> = {
  '1st': 'cyan',
  '2nd': 'pink',
  '3rd': 'violet',
  volunteer: 'green',
  participant: 'orange',
};

function Achievements() {
  const { t, tr } = useLanguage();
  const items = tr<AchievementItem[]>('achievements.items');
  return (
    <section id="achievements" className="stage-shell content-wrap section-stage">
      <SectionHeader stage={t('achievements.stage')} title={t('achievements.title')} lead={t('achievements.lead')} />
      <div className="achievement-grid">
        {items.map((item, index) => {
          const Icon = achievementIcons[item.event] ?? MedalIcon;
          return (
            <motion.article key={`${item.event}-${item.year}-${index}`} className={`achievement-card glass-card ${achievementColors[item.place]}`} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.12 }} transition={{ delay: (index % 4) * 0.06 }} whileHover={{ y: -6 }}>
              <div className="achievement-top"><Icon /><span>{item.year}</span></div>
              <strong>{t('achievements.labels', item.place)}</strong>
              <p>{t('achievements.events', item.event)}</p>
              <span className="achievement-seal" aria-hidden="true">✦</span>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

function ProjectModal({ project, onClose }: { project: ProjectKey; onClose: () => void }) {
  const { t, tr } = useLanguage();
  const Icon = project === 'tickets' ? TicketIcon : QuizIcon;
  return (
    <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div className="project-modal glass-card" role="dialog" aria-modal="true" aria-labelledby="project-title" initial={{ opacity: 0, y: 22, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 22, scale: 0.96 }} onClick={(event) => event.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label={t('ui.close')}>×</button>
        <div className="modal-icon"><Icon /></div>
        <span className="quest-status">{t(`projects.items.${project}.type`)}</span>
        <h2 id="project-title">{t(`projects.items.${project}.title`)}</h2>
        <p>{t(`projects.items.${project}.description`)}</p>
        <div className="tag-row">
          {tr<string[]>(`projects.items.${project}.tags`).map((tag) => <span key={tag}>{tag}</span>)}
        </div>
        <GlassButton href={`mailto:${t('contact.email')}?subject=${encodeURIComponent(t(`projects.items.${project}.title`))}`} className="primary-button">{t('contact.send')}</GlassButton>
      </motion.div>
    </motion.div>
  );
}

function Projects() {
  const { t } = useLanguage();
  const [active, setActive] = useState<ProjectKey | null>(null);
  const action = useGameAction();
  const projects: { key: ProjectKey; Icon: IconComponent; color: string }[] = [
    { key: 'tickets', Icon: TicketIcon, color: 'cyan' },
    { key: 'quiz', Icon: QuizIcon, color: 'pink' },
  ];
  return (
    <section id="projects" className="stage-shell content-wrap section-stage">
      <SectionHeader stage={t('projects.stage')} title={t('projects.title')} lead={t('projects.lead')} />
      <div className="project-grid">
        {projects.map(({ key, Icon, color }, index) => (
          <motion.button key={key} type="button" className={`project-card glass-card ${color}`} onClick={() => { action(); setActive(key); }} whileHover={{ y: -8 }} whileTap={{ scale: 0.98 }} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.1 }} aria-label={t('ui.openProject')}>
            <span className="project-number">0{index + 1}</span>
            <Icon />
            <span className="quest-status">{t(`projects.items.${key}.type`)}</span>
            <h3>{t(`projects.items.${key}.title`)}</h3>
            <p>{t(`projects.items.${key}.short`)}</p>
            <span className="open-arrow" aria-hidden="true">↗</span>
          </motion.button>
        ))}
      </div>
      <AnimatePresence>{active ? <ProjectModal project={active} onClose={() => setActive(null)} /> : null}</AnimatePresence>
    </section>
  );
}

const interestIcons: Record<string, IconComponent> = { books: BookIcon, films: FilmIcon, painting: PaletteIcon, yoga: YogaIcon, climbing: ClimbingIcon, swimming: SwimIcon };

function Interests() {
  const { t } = useLanguage();
  const keys = ['books', 'films', 'painting', 'yoga', 'climbing', 'swimming'];
  return (
    <section id="interests" className="stage-shell content-wrap section-stage">
      <SectionHeader stage={t('interests.stage')} title={t('interests.title')} lead={t('interests.lead')} />
      <div className="interest-grid">
        {keys.map((key, index) => {
          const Icon = interestIcons[key];
          return (
            <motion.div key={key} className="interest-orb glass-card" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.06 }} whileHover={{ y: -8, rotate: index % 2 === 0 ? -2 : 2 }}>
              <span className="orb-index">0{index + 1}</span>
              <Icon />
              <span>{t(`interests.items.${key}`)}</span>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

function FuturePlans() {
  const { t, tr } = useLanguage();
  const keys = ['short', 'medium', 'long'] as const;
  return (
    <section id="plans" className="stage-shell content-wrap section-stage">
      <SectionHeader stage={t('plans.stage')} title={t('plans.title')} lead={t('plans.lead')} />
      <div className="skill-tree">
        <div className="tree-path" aria-hidden="true" />
        {keys.map((key, index) => {
          const plan = tr<PlanItem>(`plans.${key}`);
          return (
            <motion.article key={key} className={`skill-node node-${key} glass-card`} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.13 }}>
              <div className="skill-node-head"><span className="node-dot" /><span>{plan.label}</span></div>
              <h3>{plan.title}</h3>
              <ul>{plan.items.map((item) => <li key={item}><span aria-hidden="true">+</span>{item}</li>)}</ul>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

function Contact() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const action = useGameAction();
  const email = t('contact.email');
  const copyEmail = async () => {
    action();
    if (navigator.clipboard) await navigator.clipboard.writeText(email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };
  return (
    <section id="contact" className="stage-shell content-wrap section-stage contact-stage">
      <SectionHeader stage={t('contact.stage')} title={t('contact.title')} lead={t('contact.lead')} />
      <div className="console-panel glass-card">
        <div className="console-top"><span>{t('ui.contactSystem')}</span><span>{t('contact.availability')}</span></div>
        <div className="console-body">
          <div><span className="console-label">{t('contact.label')}</span><a className="email-display" href={`mailto:${email}`}>{email}</a></div>
          <div className="console-actions"><GlassButton onClick={copyEmail}>{copied ? t('ui.copied') : t('ui.copyEmail')}</GlassButton><GlassButton href={`mailto:${email}`} className="secondary-button">{t('contact.send')}</GlassButton></div>
        </div>
        <p className="copy-status" aria-live="polite">{copied ? t('ui.emailCopied') : t('ui.contactHint')}</p>
      </div>
    </section>
  );
}

function Footer() {
  const { t } = useLanguage();
  return <footer className="site-footer content-wrap"><span>{t('ui.footerMark')}</span><span>{t('ui.rights')}</span><span>{t('ui.location')}</span></footer>;
}

function Site() {
  const { t } = useLanguage();
  return (
    <div className="site-shell">
      <CursorGlow />
      <div className="starfield" aria-hidden="true" />
      <div className="grid-overlay" aria-hidden="true" />
      <a className="skip-link" href="#main">{t('ui.skip')}</a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Education />
        <Achievements />
        <Projects />
        <Interests />
        <FuturePlans />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return <LanguageProvider><Site /></LanguageProvider>;
}
