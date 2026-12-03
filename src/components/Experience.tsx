import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import {
  Briefcase,
  Code2,
  Database,
  Server,
  Globe,
  GitBranch,
} from 'lucide-react';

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
      return <Code2 size={18} />;
    case 'backend':
      return <Server size={18} />;
    case 'database':
      return <Database size={18} />;
    case 'web':
      return <Globe size={18} />;
    case 'deployment':
      return <GitBranch size={18} />;
    default:
      return <Briefcase size={18} />;
  }
};

export default function Experience() {
  const { t } = useTranslation();

  return (
    <section
      id="experience"
      className="py-24 relative px-6 z-10 border-t border-white/[0.08] bg-[var(--section-alt)]"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.04] text-[#60a5fa] [.light_&]:text-[#2563eb] text-xs font-semibold tracking-widest mb-4">
            MY TECHNICAL EXPERIENCE
          </span>

          <h2 className="text-3xl md:text-5xl font-display font-bold text-white">
            {t('experience.title')}
          </h2>

          <p className="text-white/55 mt-4 max-w-2xl mx-auto">
            My practical development knowledge across frontend, backend
            programming, databases, and modern web technologies.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-[20px] md:left-[28px] top-4 bottom-4 w-px bg-white/10" />

          {milestones.map((item, idx) => (
            <motion.div
              key={item.type}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="relative flex items-start mb-10 last:mb-0 group"
            >
              <div className="sticky top-24 z-10 flex-shrink-0 w-[40px] md:w-[56px] flex justify-center mt-6">
                <div className="w-10 h-10 rounded-xl bg-[var(--surface)] border border-white/15 flex items-center justify-center text-[#60a5fa] [.light_&]:text-[#2563eb] group-hover:border-white/30 transition-colors">
                  {getIcon(item.type)}
                </div>
              </div>

              <div className="ml-4 md:ml-8 flex-1">
                <article className="glass-panel p-6 md:p-8 rounded-2xl border border-white/10 group-hover:-translate-y-1 group-hover:border-white/20 transition-all duration-250 relative overflow-hidden">
                  <div className="absolute -top-3 -right-3 p-4 opacity-[0.04] text-white pointer-events-none">
                    <div className="text-7xl font-display font-bold leading-none">
                      {String(idx + 1).padStart(2, '0')}
                    </div>
                  </div>

                  <div className="relative z-10">
                    <span className="inline-block px-3 py-1 rounded-md bg-white/[0.04] text-white/65 text-xs font-mono mb-4 border border-white/10">
                      {item.date}
                    </span>

                    <h3 className="text-xl md:text-2xl font-bold text-white mb-1.5">
                      {item.title}
                    </h3>

                    <p className="text-[#60a5fa] [.light_&]:text-[#2563eb] text-xs md:text-sm font-semibold mb-4 uppercase tracking-wider">
                      {item.org}
                    </p>

                    <p className="text-white/60 text-sm md:text-base leading-relaxed max-w-2xl">
                      {item.desc}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-5">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-white/75 text-xs font-mono"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
