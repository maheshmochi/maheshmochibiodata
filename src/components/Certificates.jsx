import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Award,
  Building2,
  Calendar,
  ExternalLink,
  Maximize2,
  Sparkles,
  X,
} from 'lucide-react';
import './Certificates.css';

const certificates = [
  {
    id: '01',
    category: 'Artificial Intelligence',
    title: 'Introduction to Generative AI',
    issuer: 'Simplilearn SkillUP · Google Cloud',
    completionDate: '21 May 2026',
    credentialId: '10254607',
    description:
      'An introduction to Generative AI concepts and how AI can support creative thinking, productivity, and practical applications.',
    keywords: ['Generative AI', 'AI Fundamentals', 'Google Cloud'],
    thumbnail: '/certificates/intro-generative-ai.png',
    file: 'https://myportfolioweb-d0cb.onrender.com/Introduction%20to%20Generative%20AI.pdf',
  },
  {
    id: '02',
    category: 'Web Development',
    title: 'Introduction to Web Development with ChatGPT',
    issuer: 'Simplilearn SkillUP',
    completionDate: '11 October 2026',
    credentialId: '10871840',
    description:
      'Exploring web development fundamentals and using ChatGPT as a learning and development assistant for coding practice and problem-solving.',
    keywords: ['Web Development', 'ChatGPT', 'Coding'],
    thumbnail: '/certificates/intro-web-dev-chatgpt.png',
    file: 'https://myportfolioweb-d0cb.onrender.com/Introduction%20to%20Web%20Development%20with%20ChatGPT.pdf',
  },
];

const Certificates = () => {
  const [previewCert, setPreviewCert] = useState(null);

  useEffect(() => {
    if (!previewCert) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setPreviewCert(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewCert]);

  return (
    <section className="certificates-section" id="certificates">
      <div className="certificates-container">
        <motion.div
          className="certificates-heading"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <span className="cert-eyebrow">
            <Sparkles size={14} />
            LEARNING &amp; ACHIEVEMENTS
          </span>

          <h2>
            My <span>Certificates</span>
          </h2>

          <p>
            Verified course completions and continuous learning milestones in
            web development and modern technologies.
          </p>
        </motion.div>

        <div className="cert-stats">
          <div className="cert-stat">
            <strong>{String(certificates.length).padStart(2, '0')}</strong>
            <span>Certificates</span>
          </div>

          <div className="cert-stat-divider" />

          <div className="cert-stat">
            <strong>02</strong>
            <span>Learning Areas</span>
          </div>

          <div className="cert-stat-divider" />

          <div className="cert-stat">
            <strong>2026</strong>
            <span>Completed</span>
          </div>
        </div>

        <div className="certificates-grid">
          {certificates.map((certificate, index) => (
            <motion.article
              className="cert-card"
              key={certificate.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
            >
              {/* Clickable Real Certificate Thumbnail */}
              <button
                type="button"
                onClick={() => setPreviewCert(certificate)}
                className="cert-thumb-btn"
                aria-label={`Preview ${certificate.title} certificate`}
              >
                <img
                  src={certificate.thumbnail}
                  alt={`${certificate.title} certificate issued by ${certificate.issuer}`}
                  loading="lazy"
                  className="cert-thumb-img"
                />

                <div className="cert-thumb-overlay">
                  <span className="cert-thumb-badge">
                    <Award size={13} />
                    CERT_{certificate.id}
                  </span>

                  <span className="cert-zoom-chip">
                    <Maximize2 size={13} />
                    Preview
                  </span>
                </div>
              </button>

              {/* Certificate Information */}
              <div className="cert-body">
                <div className="cert-meta-top">
                  <span className="cert-category">{certificate.category}</span>
                  <span className="cert-code">ID: {certificate.credentialId}</span>
                </div>

                <h3>{certificate.title}</h3>

                <div className="cert-details-row">
                  <span className="cert-detail-item">
                    <Building2 size={14} aria-hidden="true" />
                    <span>{certificate.issuer}</span>
                  </span>

                  <span className="cert-detail-item">
                    <Calendar size={14} aria-hidden="true" />
                    <span>{certificate.completionDate}</span>
                  </span>
                </div>

                <p className="cert-description">{certificate.description}</p>

                <div className="cert-keywords">
                  {certificate.keywords.map((keyword) => (
                    <span key={keyword}>{keyword}</span>
                  ))}
                </div>

                <div className="cert-card-footer">
                  <a
                    href={certificate.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                    aria-label={`View original ${certificate.title} certificate PDF`}
                  >
                    View Certificate
                    <ExternalLink size={15} />
                  </a>

                  <button
                    type="button"
                    onClick={() => setPreviewCert(certificate)}
                    className="btn-secondary"
                  >
                    <Maximize2 size={15} />
                    Preview
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="cert-bottom-note">
          <Sparkles size={16} />
          <p>
            <strong>Always learning.</strong> Turning knowledge into practical
            skills through continuous learning and projects.
          </p>
        </div>
      </div>

      {/* Larger Preview Modal */}
      <AnimatePresence>
        {previewCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${previewCert.title} certificate preview`}
            className="cert-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setPreviewCert(null)}
          >
            <motion.div
              className="cert-modal-dialog"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="cert-modal-header">
                <div>
                  <h4>{previewCert.title}</h4>
                  <p>
                    {previewCert.issuer} · Completed {previewCert.completionDate}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  aria-label="Close preview"
                  className="icon-btn"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="cert-modal-body">
                <img
                  src={previewCert.thumbnail}
                  alt={`${previewCert.title} certificate full preview`}
                  className="cert-modal-img"
                />
              </div>

              <div className="cert-modal-footer">
                <span className="cert-code">
                  Certificate ID: {previewCert.credentialId}
                </span>

                <a
                  href={previewCert.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Open Original Certificate
                  <ExternalLink size={15} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certificates;
