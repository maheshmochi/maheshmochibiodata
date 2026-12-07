import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Code2,
  Database,
  GitBranch,
  Layers3,
  Lightbulb,
  Plug,
  Server,
  Sparkles,
  Terminal,
} from 'lucide-react';
import './skills.css';

function TechIcon({ name }: { name: string }) {
  switch (name) {
    case 'HTML5':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
          <path d="M4 3l1.5 16.5L12 21l6.5-1.5L20 3H4z" fill="#E34F26" />
          <path d="M12 5v14.2l5.2-1.2L18.4 5H12z" fill="#EF652A" />
          <path d="M7.5 8h9l-.3 2.5h-6l.2 2.2h5.5L15.3 17l-3.3.9-3.3-.9-.2-2.2h2.3l.1 1 1.1.3 1.1-.3.2-1.7H8.2L7.5 8z" fill="#fff" />
        </svg>
      );
    case 'CSS3':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
          <path d="M4 3l1.5 16.5L12 21l6.5-1.5L20 3H4z" fill="#1572B6" />
          <path d="M12 5v14.2l5.2-1.2L18.4 5H12z" fill="#33A9DC" />
          <path d="M7.5 8h9l-.3 2.3H12l3.9 1.6-.4 4.8L12 17.8l-3.5-1.1-.2-2h2.2l.1.9 1.4.4 1.4-.4.2-1.8H8.4l-.2-2.1h4.1L16 10.3H7.7L7.5 8z" fill="#fff" />
        </svg>
      );
    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
          <path d="M10.8 16.8c0 1.4-.8 2.2-2.2 2.2-.9 0-1.6-.4-2-1.1l1.3-.8c.2.4.5.6.9.6.4 0 .6-.2.6-.9v-5h1.4v5zm4.8 2.2c-1.4 0-2.4-.6-2.9-1.5l1.3-.8c.3.6.8.9 1.6.9.7 0 1.1-.3 1.1-.7 0-.5-.4-.7-1.2-1l-.5-.2c-1.2-.5-2-1.1-2-2.4 0-1.2.9-2.1 2.4-2.1 1.1 0 1.8.4 2.3 1.3l-1.2.8c-.3-.5-.6-.7-1.1-.7-.5 0-.8.3-.8.7 0 .5.3.7 1.1 1l.5.2c1.4.6 2.2 1.2 2.2 2.5 0 1.4-1.1 2.2-2.8 2.2z" fill="#0F172A" />
        </svg>
      );
    case 'React.js':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#38BDF8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#38BDF8" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(60 12 12)" stroke="#38BDF8" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(120 12 12)" stroke="#38BDF8" strokeWidth="1.5" />
        </svg>
      );
    case 'PHP':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="10" ry="6.5" fill="#777BB4" />
          <text x="12" y="14.5" textAnchor="middle" fill="#fff" fontSize="7" fontWeight="700" fontFamily="monospace">php</text>
        </svg>
      );
    case 'MySQL':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7" ry="2.8" stroke="#00758F" strokeWidth="1.7" />
          <path d="M5 6v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6" stroke="#00758F" strokeWidth="1.7" />
          <path d="M5 12v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-6" stroke="#F29111" strokeWidth="1.7" />
        </svg>
      );
    case 'MongoDB':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
          <path d="M12 2.5C9.2 6 7.5 9.2 7.5 13c0 3.2 1.8 5.9 4.5 7.2 2.7-1.3 4.5-4 4.5-7.2 0-3.8-1.7-7-4.5-10.5z" fill="#10AA50" />
          <path d="M12 6.5v15" stroke="#D1FAE5" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'Java':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
          <path d="M7 13h9v3.5a4.5 4.5 0 01-9 0V13z" stroke="#EA580C" strokeWidth="1.7" />
          <path d="M16 14h1.5a2 2 0 010 4H16" stroke="#EA580C" strokeWidth="1.7" />
          <path d="M10 9.5c0-1 1-1.5 1-2.5M13.5 9.5c0-1 1-1.5 1-2.5" stroke="#60A5FA" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'C':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
          <polygon points="12,2 20.5,7 20.5,17 12,22 3.5,17 3.5,7" fill="#2563EB" />
          <text x="12" y="15.5" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700" fontFamily="sans-serif">C</text>
        </svg>
      );
    case 'C++':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
          <polygon points="12,2 20.5,7 20.5,17 12,22 3.5,17 3.5,7" fill="#00599C" />
          <text x="12" y="14.8" textAnchor="middle" fill="#fff" fontSize="7.5" fontWeight="700" fontFamily="sans-serif">C++</text>
        </svg>
      );
    case 'Git':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" transform="rotate(45 12 12)" fill="#F05032" />
          <circle cx="12" cy="8.5" r="1.4" fill="#fff" />
          <circle cx="12" cy="15.5" r="1.4" fill="#fff" />
          <circle cx="15.5" cy="12" r="1.4" fill="#fff" />
          <path d="M12 9.5v5M12 10.5l2.5 1.5" stroke="#fff" strokeWidth="1.4" />
        </svg>
      );
    case 'GitHub':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      );
    case 'VS Code':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
          <path d="M17.5 3L9 11.2 5.2 8.3 3.5 9.6l3.7 3.4-3.7 3.4 1.7 1.3L9 14.8l8.5 6.2 3-1.5V4.5L17.5 3zm0 4.2v9.6L12.1 12l5.4-4.8z" fill="#007ACC" />
        </svg>
      );
    case 'Vercel':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
          <path d="M12 4L21 20H3L12 4Z" />
        </svg>
      );
    case 'API Integration':
      return <Plug size={15} className="text-[#60a5fa] [.light_&]:text-[#2563eb]" aria-hidden="true" />;
    case 'AI Tools':
      return <Sparkles size={15} className="text-[#60a5fa] [.light_&]:text-[#2563eb]" aria-hidden="true" />;
    case 'Problem Solving':
      return <Lightbulb size={15} className="text-amber-400 [.light_&]:text-amber-600" aria-hidden="true" />;
    default:
      return <Code2 size={15} aria-hidden="true" />;
  }
}

const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Building responsive, accessible interfaces and component-based web apps.',
    icon: Code2,
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Server-side logic, form handling, and external API connectivity.',
    icon: Server,
    skills: ['PHP', 'API Integration'],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Relational queries with MySQL and foundational NoSQL modeling.',
    icon: Database,
    skills: ['MySQL', 'MongoDB'],
  },
  {
    id: 'programming',
    title: 'Programming Languages',
    subtitle: 'Core computer science fundamentals, OOP concepts, and DSA practice.',
    icon: Terminal,
    skills: ['Java', 'C', 'C++'],
  },
  {
    id: 'tools',
    title: 'Tools & Workflow',
    subtitle: 'Version control, deployment pipelines, and AI-assisted productivity.',
    icon: GitBranch,
    skills: ['Git', 'GitHub', 'VS Code', 'Vercel', 'AI Tools', 'Problem Solving'],
  },
];

export default function Skills() {
  const [activeSkill, setActiveSkill] = useState('React.js');

  return (
    <section id="skills" className="skills-section">
      <div className="skills-glow" aria-hidden="true" />

      <div className="skills-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="skills-heading"
        >
          <div className="skills-eyebrow">
            <Layers3 size={14} aria-hidden="true" />
            <span>TECHNICAL EXPERTISE</span>
          </div>

          <h2 className="skills-title">
            Skills &amp; <span>Technologies</span>
          </h2>

          <p className="skills-description">
            Technologies and tools I use to build responsive, modern, and
            user-focused web applications.
          </p>
        </motion.div>

        <div className="skills-cards-grid">
          {skillCategories.map((category, index) => {
            const CategoryIcon = category.icon;

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={{ y: -5 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.48,
                  delay: index * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="skills-category-card"
              >
                <div className="skills-card-inner">
                  <div className="skills-card-head">
                    <div className="skills-card-title-wrap">
                      <div className="skills-card-icon">
                        <CategoryIcon size={19} aria-hidden="true" />
                      </div>
                      <h3>{category.title}</h3>
                    </div>

                    <span className="skills-card-count">
                      {String(category.skills.length).padStart(2, '0')}
                    </span>
                  </div>

                  <p className="skills-card-subtitle">{category.subtitle}</p>
                </div>

                <div className="skills-items-list">
                  {category.skills.map((skill) => {
                    const isActive = activeSkill === skill;
                    return (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => setActiveSkill(skill)}
                        onMouseEnter={() => setActiveSkill(skill)}
                        className={`skills-tech-pill ${
                          isActive ? 'skills-tech-pill-active' : ''
                        }`}
                      >
                        <span className="skills-tech-icon">
                          <TechIcon name={skill} />
                        </span>
                        <span>{skill}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="skills-stats"
        >
          <div className="skills-stat">
            <strong>04</strong>
            <span>Frontend Technologies</span>
          </div>

          <div className="skills-stat">
            <strong>03</strong>
            <span>Backend &amp; Databases</span>
          </div>

          <div className="skills-stat">
            <strong>03</strong>
            <span>Programming Languages</span>
          </div>

          <div className="skills-stat">
            <strong>06</strong>
            <span>Tools &amp; Workflow</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
