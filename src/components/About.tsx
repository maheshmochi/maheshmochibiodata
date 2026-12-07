import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Braces,
  Code2,
  Database,
  GraduationCap,
  Rocket,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';
import { scrollToSection } from '../utils/scrollToSection';
import './about.css';

const cards = [
  {
    number: '01',
    icon: Terminal,
    title: 'Frontend Engineering',
    desc: 'Building modern, responsive, and interactive interfaces using React.js, JavaScript, HTML5, and CSS3.',
    tags: ['React.js', 'JavaScript', 'Tailwind CSS'],
  },
  {
    number: '02',
    icon: Code2,
    title: 'Modern Web Development',
    desc: 'Creating seamless web experiences with reusable components, modern UI architecture, and clean layouts.',
    tags: ['UI/UX', 'Responsive UI', 'Components'],
  },
  {
    number: '03',
    icon: Database,
    title: 'Backend & Database',
    desc: 'Working with PHP and MySQL to develop functional applications with authentication and database integration.',
    tags: ['PHP', 'MySQL', 'API'],
  },
  {
    number: '04',
    icon: Rocket,
    title: 'Learning & Building',
    desc: 'Exploring new technologies, strengthening programming fundamentals, and building real-world projects.',
    tags: ['DSA', 'Problem Solving', 'Projects'],
  },
];

export default function About() {
  const { t } = useTranslation();

  return (
    <section id="about" className="about-section">
      <div className="about-glow" aria-hidden="true" />

      <div className="about-container">
        {/* Top Two-Column Developer Profile + Code Card */}
        <div className="about-hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <div className="about-eyebrow">
              <Sparkles size={14} aria-hidden="true" />
              <span>About Me / Developer</span>
            </div>

            <h2 className="about-heading">
              {t('about.title')}
              <br />
              <span className="about-heading-accent">Beyond The Code.</span>
            </h2>

            <p className="about-bio">
              I&apos;m Mahesh Mochi, a B.Sc. IT student at Hemchandracharya
              North Gujarat University (HNGU), graduating in 2027. I&apos;m
              passionate about Frontend Development and enjoy building modern,
              responsive web applications using React.js and JavaScript.
              I&apos;m continuously strengthening my programming fundamentals,
              learning Data Structures and Algorithms (DSA), and improving my
              skills through real-world projects.
            </p>

            <div className="about-badges">
              <div className="about-status-pill">
                <span className="about-live-dot" aria-hidden="true" />
                <span>Currently Learning &amp; Building</span>
              </div>

              <div className="about-status-pill">
                <GraduationCap
                  size={15}
                  className="text-[#8ab4f8] [.light_&]:text-[#2563eb]"
                  aria-hidden="true"
                />
                <span>B.Sc. IT · HNGU · 2027</span>
              </div>
            </div>
          </motion.div>

          {/* Real Developer IDE Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="about-ide"
          >
            <div className="about-ide-header">
              <div className="about-ide-dots" aria-hidden="true">
                <span className="bg-red-500/80" />
                <span className="bg-amber-400/80" />
                <span className="bg-emerald-500/80" />
              </div>

              <div className="about-ide-tab">
                <span className="about-ide-ts-badge">TS</span>
                <span>developer.ts</span>
              </div>

              <Braces
                size={15}
                className="text-[#8ab4f8] [.light_&]:text-[#2563eb]"
                aria-hidden="true"
              />
            </div>

            <div className="about-ide-body">
              <div className="about-ide-line">
                <span className="about-ide-ln">1</span>
                <span className="about-tok-comment">// A little about me</span>
              </div>
              <div className="about-ide-line">
                <span className="about-ide-ln">2</span>
                <span>
                  <span className="about-tok-keyword">const</span>{' '}
                  <span className="about-tok-var">developer</span>
                  <span className="about-tok-punct">: </span>
                  <span className="about-tok-type">Profile</span>{' '}
                  <span className="about-tok-punct">= {'{'}</span>
                </span>
              </div>
              <div className="about-ide-line">
                <span className="about-ide-ln">3</span>
                <span className="pl-5">
                  <span className="about-tok-prop">name</span>
                  <span className="about-tok-punct">: </span>
                  <span className="about-tok-string">&quot;Mahesh Mochi&quot;</span>
                  <span className="about-tok-punct">,</span>
                </span>
              </div>
              <div className="about-ide-line">
                <span className="about-ide-ln">4</span>
                <span className="pl-5">
                  <span className="about-tok-prop">role</span>
                  <span className="about-tok-punct">: </span>
                  <span className="about-tok-string">
                    &quot;Frontend Developer&quot;
                  </span>
                  <span className="about-tok-punct">,</span>
                </span>
              </div>
              <div className="about-ide-line">
                <span className="about-ide-ln">5</span>
                <span className="pl-5">
                  <span className="about-tok-prop">education</span>
                  <span className="about-tok-punct">: </span>
                  <span className="about-tok-string">&quot;B.Sc. IT&quot;</span>
                  <span className="about-tok-punct">,</span>
                </span>
              </div>
              <div className="about-ide-line">
                <span className="about-ide-ln">6</span>
                <span className="pl-5">
                  <span className="about-tok-prop">passion</span>
                  <span className="about-tok-punct">: </span>
                  <span className="about-tok-string">
                    &quot;Building Experiences&quot;
                  </span>
                  <span className="about-tok-punct">,</span>
                </span>
              </div>
              <div className="about-ide-line">
                <span className="about-ide-ln">7</span>
                <span className="pl-5">
                  <span className="about-tok-prop">mindset</span>
                  <span className="about-tok-punct">: </span>
                  <span className="about-tok-string">
                    &quot;Always Learning&quot;
                  </span>
                </span>
              </div>
              <div className="about-ide-line">
                <span className="about-ide-ln">8</span>
                <span className="about-tok-punct">{'};'}</span>
              </div>
            </div>

            <div className="about-ide-footer">
              <span className="about-ide-footer-left">
                <span className="about-ide-footer-dot" aria-hidden="true" />
                <span>TypeScript</span>
              </span>
              <span>UTF-8 · Ln 8, Col 3</span>
            </div>
          </motion.div>
        </div>

        {/* Expertise Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="about-expertise-header"
        >
          <div>
            <p className="about-expertise-kicker">What I Do</p>
            <h3 className="about-expertise-title">
              My Expertise<span className="text-[#2563eb]">.</span>
            </h3>
          </div>

          <p className="about-expertise-sub">
            Exploring technologies and turning creative ideas into meaningful
            digital experiences.
          </p>
        </motion.div>

        {/* Expertise Cards */}
        <div className="about-cards-grid">
          {cards.map((card, idx) => {
            const Icon = card.icon;

            return (
              <motion.article
                key={card.number}
                initial={{ opacity: 0, y: 26, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.985 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="about-card"
              >
                <div className="about-card-content">
                  <div className="about-card-top">
                    <div className="about-card-icon">
                      <Icon size={21} strokeWidth={1.75} aria-hidden="true" />
                    </div>

                    <span className="about-card-num">/{card.number}</span>
                  </div>

                  <h4 className="about-card-title">{card.title}</h4>

                  <p className="about-card-desc">{card.desc}</p>
                </div>

                <div className="about-card-tags">
                  {card.tags.map((tag) => (
                    <span key={tag} className="about-card-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="about-cta-banner"
        >
          <div className="about-cta-inner">
            <div>
              <div className="about-cta-kicker">
                <Zap size={14} aria-hidden="true" />
                <span>Have an idea?</span>
              </div>

              <h3 className="about-cta-title">
                Let&apos;s Build Something Amazing.
              </h3>

              <p className="about-cta-desc">
                Turning imagination into interactive digital experiences.
              </p>
            </div>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#contact');
              }}
              className="btn-primary whitespace-nowrap"
            >
              Let&apos;s Connect
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
