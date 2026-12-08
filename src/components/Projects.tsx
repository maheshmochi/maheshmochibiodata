import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Globe,
  LayoutDashboard,
  Sparkles,
} from 'lucide-react';

interface ProjectItem {
  title: string;
  category: string;
  number: string;
  desc: string;
  tech: string[];
  github: string | null;
  live: string | null;
  adminUrl?: string | null;
  status: string;
  image: string;
  imageAlt: string;
}

export default function Projects() {
  const { t } = useTranslation();

  const projects: ProjectItem[] = [
    {
      title: 'React.js Portfolio Website',
      category: 'Personal Project',
      number: '01',
      desc: 'A modern, responsive developer portfolio showcasing my skills, projects, and frontend development journey. Features a clean interface, smooth transitions, and layouts optimized for mobile, tablet, and desktop.',
      tech: ['React.js', 'TypeScript', 'Tailwind CSS', 'Vite'],
      github: 'https://github.com/maheshmochi/maheshmochibiodata',
      live: 'https://maheshmochibiodata.vercel.app/',
      status: 'Live',
      image: '/projects/portfolio.png',
      imageAlt: 'Screenshot of Mahesh Mochi React.js Portfolio Website',
    },
    {
      title: 'CraveBit – Food Delivery Management System',
      category: 'Online Restaurant & Food Delivery App',
      number: '02',
      desc: 'A Zomato-inspired online food delivery and restaurant ordering web application built with Core PHP and MySQL/MariaDB, featuring dynamic food listings, AJAX cart & order updates, and an integrated Admin Dashboard for managing orders, menus, customers, delivery riders, and reports.',
      tech: [
        'Core PHP',
        'MySQL / MariaDB',
        'HTML5',
        'CSS3',
        'Vanilla JavaScript',
        'Fetch API / AJAX',
      ],
      github: null,
      live: 'https://cravebitonline.freedev.app/',
      adminUrl: 'https://cravebitonline.freedev.app/admin/',
      status: 'Live',
      image: '/projects/cravebit-preview.jpg',
      imageAlt:
        'Desktop website preview of CraveBit online food delivery and restaurant ordering platform',
    },
  ];

  const liveProjects = projects.filter((p) => p.status === 'Live').length;
  const developmentProjects = projects.filter(
    (p) => p.status === 'In Development'
  ).length;

  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="projects-heading"
        >
          <div className="projects-heading-content">
            <div className="projects-eyebrow">
              <Sparkles size={14} aria-hidden="true" />
              <span>Things I&apos;ve been building</span>
            </div>

            <h2>
              {t('projects.title')}
              <span className="projects-title-dot">.</span>
            </h2>

            <p>
              A collection of projects built while exploring modern web
              development, responsive interfaces, and practical digital
              experiences.
            </p>
          </div>

          <a
            href="https://github.com/maheshmochi/maheshmochibiodata"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <Github size={16} aria-hidden="true" />
            Explore GitHub
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </motion.div>

        {/* Project Statistics */}
        <div className="projects-stats">
          <div className="projects-stat">
            <strong>{String(projects.length).padStart(2, '0')}</strong>
            <span>Featured Projects</span>
          </div>

          <div className="projects-stat-divider" />

          <div className="projects-stat">
            <strong>{String(liveProjects).padStart(2, '0')}</strong>
            <span>Live Websites</span>
          </div>

          <div className="projects-stat-divider" />

          <div className="projects-stat">
            <strong>{String(developmentProjects).padStart(2, '0')}</strong>
            <span>In Development</span>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {projects.map((project, idx) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="project-card"
            >
              <div className="project-media">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  className="project-media-img"
                />

                <div className="project-status">
                  <span
                    className={`project-status-dot ${
                      project.status === 'Live' ? 'is-live' : ''
                    }`}
                  />
                  <span>{project.status}</span>
                </div>

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} live website`}
                    className="project-quick-link"
                  >
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
              </div>

              <div className="project-details">
                <div className="project-meta-row">
                  <span className="project-category-label">
                    {project.category}
                  </span>
                  <span className="project-index-label">#{project.number}</span>
                </div>

                <h3 className="project-title">{project.title}</h3>

                <p className="project-description">{project.desc}</p>

                <div className="project-tech-list">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-actions flex-wrap">
                  {project.live ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary project-live-button"
                    >
                      <Globe size={15} aria-hidden="true" />
                      {t('projects.live')}
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="project-building-label">
                      <span />
                      In Development
                    </span>
                  )}

                  {project.adminUrl && (
                    <a
                      href={project.adminUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} Admin UI`}
                      className="btn-secondary"
                    >
                      <LayoutDashboard size={15} aria-hidden="true" />
                      <span>Admin UI</span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  )}

                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} GitHub repository`}
                      className="btn-secondary"
                    >
                      <Github size={16} aria-hidden="true" />
                      {t('projects.github')}
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      aria-label={`${project.title} GitHub repository coming soon`}
                      title="GitHub repository coming soon"
                      className="btn-secondary opacity-75 cursor-not-allowed"
                    >
                      <Github size={16} aria-hidden="true" />
                      <span>Coming Soon</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="projects-bottom">
          <p>Always learning. Always building.</p>

          <a
            href="https://github.com/maheshmochi"
            target="_blank"
            rel="noopener noreferrer"
          >
            Discover more on GitHub
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
