import { motion } from 'motion/react';
import {
  ArrowUpRight,
  BrainCircuit,
  Code2,
  GraduationCap,
  Layers3,
  Sparkles,
} from 'lucide-react';
import { scrollToSection } from '../utils/scrollToSection';
import './Journey.css';

const journey = [
  {
    number: '01',
    date: '2024 — 2027',
    title: 'B.Sc. Information Technology',
    subtitle: 'Hemchandracharya North Gujarat University',
    description:
      'Currently pursuing B.Sc. IT, building an academic foundation in computer science, programming, software development, and information technology.',
    icon: GraduationCap,
    tags: ['B.Sc. IT', 'HNGU', 'Graduating 2027'],
    status: 'Currently Studying',
    statusVariant: 'active',
  },
  {
    number: '02',
    date: 'PROGRAMMING FOUNDATION',
    title: 'Learning Programming & Backend',
    subtitle: 'Core Programming Concepts',
    description:
      'Developing programming knowledge with PHP, understanding backend logic, object-oriented programming, and database connectivity while strengthening programming fundamentals.',
    icon: Code2,
    tags: ['PHP', 'OOP', 'Programming Logic'],
    status: 'Ongoing',
    statusVariant: 'ongoing',
  },
  {
    number: '03',
    date: 'WEB DEVELOPMENT',
    title: 'Exploring Modern Web Technologies',
    subtitle: 'Frontend & Backend Development',
    description:
      'Learning to create complete web experiences using modern frontend technologies and backend programming while exploring different database technologies.',
    icon: Layers3,
    tags: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
    status: 'Ongoing',
    statusVariant: 'ongoing',
  },
  {
    number: '04',
    date: 'CONTINUOUS LEARNING',
    title: 'Expanding Technical Knowledge',
    subtitle: 'Databases & Problem Solving',
    description:
      'Improving database knowledge through MySQL and exploring MongoDB fundamentals while practicing problem solving and Data Structures & Algorithms.',
    icon: BrainCircuit,
    tags: ['MySQL', 'MongoDB Basics', 'DSA'],
    status: 'In Progress',
    statusVariant: 'progress',
  },
];

export default function Journey() {
  return (
    <section className="journey-section" id="journey">
      <div className="journey-glow" aria-hidden="true" />

      <div className="journey-container">
        <motion.div
          className="journey-heading"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="journey-eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            THE PATH SO FAR
          </span>

          <h2>
            My <span>Journey.</span>
          </h2>

          <p>
            My academic background, programming foundations, and continuous
            learning journey in web development.
          </p>
        </motion.div>

        <div className="journey-timeline">
          <motion.div
            className="journey-line"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'top' }}
            aria-hidden="true"
          />

          {journey.map((item, index) => {
            const ItemIcon = item.icon;

            return (
              <motion.article
                className="journey-item"
                key={item.number}
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.48,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="journey-marker" aria-hidden="true">
                  <span>{item.number}</span>
                </div>

                <div className="journey-connector" aria-hidden="true" />

                <motion.div
                  className="journey-card"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="journey-card-inner">
                    <div className="journey-card-top">
                      <span className="journey-date">{item.date}</span>
                      <span
                        className={`journey-status is-${item.statusVariant}`}
                      >
                        <span className="journey-status-dot" />
                        {item.status}
                      </span>
                    </div>

                    <div className="journey-card-main">
                      <div className="journey-icon">
                        <ItemIcon
                          size={21}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </div>

                      <div className="journey-content">
                        <h3>{item.title}</h3>
                        <h4>{item.subtitle}</h4>
                        <p>{item.description}</p>

                        <div className="journey-tags">
                          {item.tags.map((tag) => (
                            <span key={tag}>{tag}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className="journey-bottom"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <span>THE JOURNEY CONTINUES</span>
            <h3>Learning Beyond the Frontend.</h3>
            <p>
              Exploring frontend, backend, and database technologies while
              continuously improving my skills.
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
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
