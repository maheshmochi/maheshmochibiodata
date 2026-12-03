import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import {
  ExternalLink,
  Github,
  Globe,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';

export default function Projects() {
  const { t } = useTranslation();

  const projects = [
    {
      title: 'React.js Portfolio Website',
      category: 'Personal Project',
      number: '01',
      desc: 'A modern, responsive developer portfolio showcasing my skills, projects, and frontend development journey. Features a clean interface, smooth transitions, and layouts optimized for mobile, tablet, and desktop.',
      tech: ['React.js', 'TypeScript', 'Tailwind CSS', 'Vite'],
      github: 'https://github.com/maheshmochi',
      live: 'https://myportfolioweb-d0cb.onrender.com',
      status: 'Live',
      image: '/projects/portfolio.png',
      imageAlt: 'Screenshot of Mahesh Mochi React.js Portfolio Website',
    },
    {
      title: 'Curtain & Craft',
      category: 'E-Commerce Project',
      number: '02',
      desc: 'A modern e-commerce experience focused on product discovery, elegant product presentation, responsive layouts, and intuitive shopping interactions. Built around reusable UI components and a user-friendly storefront.',
      tech: [
        'React.js',
        'JavaScript',
        'HTML5',
        'CSS3',
        'Responsive Design',
      ],
      github: 'https://github.com/maheshmochi',
      live: null,
      status: 'In Development',
      image: '/projects/curtain-craft.jpg',
      imageAlt: 'Storefront preview of Curtain & Craft e-commerce project',
    },
    {
      title: 'Hemani Beauty Parlour',
      category: 'Beauty & Salon Website',
      number: '03',
      desc: 'A beauty parlour website featuring salon aesthetics, bridal makeup showcases, beauty services, curated packages, image galleries, and an appointment booking experience with WhatsApp integration.',
      tech: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'Responsive Design',
        'WhatsApp Integration',
      ],
      github: 'https://github.com/maheshmochi',
      live: 'https://hemani-beauty-parlour.vercel.app/',
      status: 'Live',
      image: '/projects/hemani-beauty.png',
      imageAlt: 'Screenshot of Hemani Beauty Parlour website',
    },
    {
      title: 'Kaprupura Online Travels',
      category: 'Travel & Tourism Website',
      number: '04',
      desc: 'A modern and responsive travel website featuring destination exploration, tour packages, bus and car rental services, an interactive itinerary planner, and a booking inquiry form integrated with Formspree.',
      tech: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'Formspree',
        'Responsive Design',
      ],
      github: 'https://github.com/maheshmochi/kaprupura-online-travels',
      live: 'https://kaprupura-online-travels.vercel.app/',
      status: 'Live',
      image: '/projects/kaprupura-travels.png',
      imageAlt: 'Screenshot of Kaprupura Online Travels website',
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
              <Sparkles size={14} />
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
            href="https://github.com/maheshmochi"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <Github size={16} />
            Explore GitHub
            <ArrowUpRight size={15} />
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
                    <ArrowUpRight size={16} />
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

                <div className="project-actions">
                  {project.live ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary project-live-button"
                    >
                      <Globe size={15} />
                      {t('projects.live')}
                      <ExternalLink size={13} />
                    </a>
                  ) : (
                    <span className="project-building-label">
                      <span />
                      In Development
                    </span>
                  )}

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} GitHub repository`}
                    className="btn-secondary"
                  >
                    <Github size={16} />
                    {t('projects.github')}
                  </a>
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
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
