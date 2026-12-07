import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import {
  Briefcase,
  Code2,
  Database,
  GitBranch,
  Globe,
  Server,
  Sparkles,
} from 'lucide-react';
import './experience.css';

const milestones = [
  {
    type: 'frontend',
    title: 'Frontend Development',
    org: 'Modern Web Interface Development',
    date: 'PRACTICAL DEVELOPMENT',
    desc: 'Building responsive and interactive websites using React.js, JavaScript, HTML5, and CSS3. Focusing on modern UI design, reusable components, clean styling, and user-friendly experiences.',
    skills: ['React.js', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    type: 'backend',
    title: 'PHP Backend Development',
    org: 'Server-Side Programming',
    date: 'BACKEND DEVELOPMENT',
    desc: 'Good command of PHP for server-side programming, handling backend logic, processing form data, managing application functionality, and connecting web applications with databases.',
    skills: ['PHP', 'Backend Logic', 'Form Handling'],
  },
  {
    type: 'database',
    title: 'Database Management',
    org: 'SQL & NoSQL Database Technologies',
    date: 'DATABASE KNOWLEDGE',
    desc: 'Working with MySQL for relational database management and understanding database connectivity. Also exploring MongoDB fundamentals, document-based storage, and basic NoSQL concepts.',
    skills: ['MySQL', 'MongoDB Basics', 'Database Connectivity'],
  },
  {
    type: 'web',
    title: 'Complete Website Development',
    org: 'Practical Website Projects',
    date: 'PROJECT IMPLEMENTATION',
    desc: 'Combining frontend interfaces with backend functionality to develop practical websites. Working with responsive layouts, user interactions, forms, and application features.',
    skills: ['Frontend', 'PHP', 'MySQL', 'Responsive Design'],
  },
  {
    type: 'deployment',
    title: 'Version Control & Deployment',
    org: 'GitHub & Vercel',
    date: 'DEVELOPMENT WORKFLOW',
    desc: 'Managing project updates with Git and GitHub, maintaining code repositories, and deploying frontend websites through Vercel to make projects accessible online.',
    skills: ['Git', 'GitHub', 'Vercel', 'Deployment'],
  },
];

const getIcon = (type: string) => {
  switch (type) {
    case 'frontend':
      return <Code2 size={18} aria-hidden="true" />;
    case 'backend':
      return <Server size={18} aria-hidden="true" />;
    case 'database':
      return <Database size={18} aria-hidden="true" />;
    case 'web':
      return <Globe size={18} aria-hidden="true" />;
    case 'deployment':
      return <GitBranch size={18} aria-hidden="true" />;
    default:
      return <Briefcase size={18} aria-hidden="true" />;
  }
};

export default function Experience() {
  const { t } = useTranslation();

  return (
    <section id="experience" className="exp-section">
      <div className="exp-glow" aria-hidden="true" />

      <div className="exp-container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="exp-heading"
        >
          <span className="exp-eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            MY TECHNICAL EXPERIENCE
          </span>

          <h2 className="exp-title">{t('experience.title')}</h2>

          <p className="exp-subtitle">
            My practical development knowledge across frontend, backend
            programming, databases, and modern web technologies.
          </p>
        </motion.div>

        <div className="exp-timeline">
          <motion.div
            className="exp-line"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'top' }}
            aria-hidden="true"
          />

          {milestones.map((item, idx) => (
            <motion.div
              key={item.type}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="exp-item"
            >
              <div className="exp-marker-col">
                <div className="exp-marker">{getIcon(item.type)}</div>
              </div>

              <motion.article
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="exp-card"
              >
                <div className="exp-card-num" aria-hidden="true">
                  {String(idx + 1).padStart(2, '0')}
                </div>

                <div className="exp-card-inner">
                  <span className="exp-date">{item.date}</span>

                  <h3 className="exp-card-title">{item.title}</h3>

                  <p className="exp-card-org">{item.org}</p>

                  <p className="exp-card-desc">{item.desc}</p>

                  <div className="exp-skills">
                    {item.skills.map((skill) => (
                      <span key={skill} className="exp-skill-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
