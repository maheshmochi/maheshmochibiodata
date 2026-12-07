import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  Award,
  BadgeCheck,
  Building2,
  Calendar,
  ExternalLink,
  Maximize2,
  Sparkles,
  X,
  ZoomIn,
  ZoomOut,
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
  const [isZoomed, setIsZoomed] = useState(false);

  const openPreview = (certificate) => {
    setIsZoomed(false);
    setPreviewCert(certificate);
  };

  const closePreview = () => {
    setPreviewCert(null);
    setIsZoomed(false);
  };

  useEffect(() => {
    if (!previewCert) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closePreview();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [previewCert]);

  return (
    <section className="certificates-section" id="certificates">
      <div className="cert-bg-glow" aria-hidden="true" />

      <div className="certificates-container">
        <motion.div
          className="certificates-heading"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="cert-eyebrow">
            <BadgeCheck size={15} aria-hidden="true" />
            VERIFIED CREDENTIALS
          </span>

          <h2>
            My <span>Certificates</span>
          </h2>

          <p>
            Verified course completions and continuous learning milestones in
            web development and modern technologies.
          </p>
        </motion.div>

        <motion.div
          className="cert-stats"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="cert-stat">
            <strong>{String(certificates.length).padStart(2, '0')}</strong>
            <span>Verified Certificates</span>
          </div>

          <div className="cert-stat">
            <strong>02</strong>
            <span>Skill Tracks</span>
          </div>

          <div className="cert-stat">
            <strong>2026</strong>
            <span>Latest Earned</span>
          </div>
        </motion.div>

        <div className="certificates-grid">
          {certificates.map((certificate, index) => (
            <motion.article
              className="cert-card"
              key={certificate.id}
              initial={{ opacity: 0, y: 22, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {/* Full-frame Clickable Certificate Thumbnail */}
              <button
                type="button"
                onClick={() => openPreview(certificate)}
                className="cert-thumb-btn"
                aria-label={`Preview ${certificate.title} certificate`}
              >
                <div className="cert-thumb-frame">
                  <img
                    src={certificate.thumbnail}
                    alt={`${certificate.title} certificate issued by ${certificate.issuer}`}
                    loading="lazy"
                    className="cert-thumb-img"
                  />
                </div>

                <div className="cert-thumb-overlay">
                  <span className="cert-thumb-badge">
                    <Award size={13} aria-hidden="true" />
                    CERT_{certificate.id}
                  </span>

                  <span className="cert-zoom-chip">
                    <Maximize2 size={13} aria-hidden="true" />
                    Click to Preview
                  </span>
                </div>
              </button>

              {/* Certificate Information */}
              <div className="cert-body">
                <div className="cert-meta-top">
                  <span className="cert-category">{certificate.category}</span>
                  <span className="cert-code">
                    ID: {certificate.credentialId}
                  </span>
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
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => openPreview(certificate)}
                    className="btn-secondary"
                  >
                    <Maximize2 size={15} aria-hidden="true" />
                    Preview
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="cert-bottom-note">
          <Sparkles size={16} aria-hidden="true" />
          <p>
            <strong>Always learning.</strong> Turning knowledge into practical
            skills through continuous learning and projects.
          </p>
        </div>
      </div>

      {/* Portal Modal rendered directly on document.body so it is never clipped */}
      {typeof document !== 'undefined' &&
        createPortal(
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
                onClick={closePreview}
              >
                <motion.div
                  className="cert-modal-dialog"
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 12 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="cert-modal-header">
                    <div className="cert-modal-title-wrap">
                      <span className="cert-modal-verified">
                        <BadgeCheck size={15} aria-hidden="true" />
                        <span>Verified</span>
                      </span>
                      <div>
                        <h4>{previewCert.title}</h4>
                        <p>
                          {previewCert.issuer} · Completed{' '}
                          {previewCert.completionDate}
                        </p>
                      </div>
                    </div>

                    <div className="cert-modal-actions">
                      <button
                        type="button"
                        onClick={() => setIsZoomed((prev) => !prev)}
                        aria-label={
                          isZoomed ? 'Fit certificate to view' : 'Zoom in certificate'
                        }
                        className="cert-modal-tool-btn"
                      >
                        {isZoomed ? (
                          <ZoomOut size={16} aria-hidden="true" />
                        ) : (
                          <ZoomIn size={16} aria-hidden="true" />
                        )}
                        <span className="hidden sm:inline">
                          {isZoomed ? 'Fit' : 'Zoom'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={closePreview}
                        aria-label="Close preview"
                        className="icon-btn"
                      >
                        <X size={18} aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div
                    className={`cert-modal-body custom-scrollbar ${
                      isZoomed ? 'is-zoomed' : ''
                    }`}
                  >
                    <img
                      src={previewCert.thumbnail}
                      alt={`${previewCert.title} certificate full preview`}
                      className={`cert-modal-img ${isZoomed ? 'is-zoomed' : ''}`}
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
                      <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};

export default Certificates;
