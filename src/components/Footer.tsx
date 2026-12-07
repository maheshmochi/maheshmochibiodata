import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUp,
  Check,
  Clock,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Moon,
  Sun,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { scrollToSection } from '../utils/scrollToSection';
import './footer.css';

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/maheshmochi', icon: Github },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/maheshmochi', icon: Linkedin },
  { name: 'Instagram', href: 'https://instagram.com/maheshmochi18', icon: Instagram },
];

const EMAIL_ADDRESS = 'parmarmahesh.b1234@gmail.com';

function getIndiaTime() {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(new Date());
}

export default function Footer() {
  const { theme, toggleTheme } = useTheme();
  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState(getIndiaTime);

  useEffect(() => {
    const timer = setInterval(() => {
      setLocalTime(getIndiaTime());
    }, 30000);

    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL_ADDRESS}`;
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer-glow" aria-hidden="true" />

      <div className="footer-container">
        <div className="footer-main">
          {/* Brand & Live Status */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="footer-brand"
          >
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="footer-logo"
            >
              <span className="footer-logo-box">M</span>

              <span className="footer-logo-text">
                <strong>MAHESH MOCHI</strong>
                <small>FRONTEND DEVELOPER</small>
              </span>
            </a>

            <p className="footer-description">
              Frontend Developer passionate about building modern, responsive,
              and user-friendly web experiences.
            </p>

            <div className="footer-status-row">
              <span className="footer-status-pill">
                <span className="footer-status-dot" aria-hidden="true" />
                <span>Available for Work</span>
              </span>

              <span className="footer-time-pill" title="Local Time in Gujarat, India">
                <Clock size={12} aria-hidden="true" />
                <span>IST · {localTime}</span>
              </span>
            </div>
          </motion.div>

          {/* Quick Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.06 }}
            className="footer-column"
          >
            <h3>Quick Links</h3>

            <nav aria-label="Footer navigation" className="footer-links">
              {quickLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                >
                  <span>{link.name}</span>
                  <span className="footer-link-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              ))}
            </nav>
          </motion.div>

          {/* Social Links & Quick Utilities */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.12 }}
            className="footer-column"
          >
            <h3>Socials</h3>

            <p className="footer-connect-text">
              Follow my work and connect across platforms.
            </p>

            <div className="footer-socials">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="icon-btn"
                  >
                    <Icon size={17} aria-hidden="true" />
                  </a>
                );
              })}

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                className="icon-btn"
              >
                {theme === 'dark' ? (
                  <Sun size={17} aria-hidden="true" />
                ) : (
                  <Moon size={17} aria-hidden="true" />
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="footer-copy-btn"
              aria-label="Copy email address"
            >
              {copied ? (
                <Check size={14} className="text-emerald-400 [.light_&]:text-emerald-600" aria-hidden="true" />
              ) : (
                <Copy size={14} aria-hidden="true" />
              )}
              <span>{copied ? 'Email copied!' : EMAIL_ADDRESS}</span>
            </button>
          </motion.div>
        </div>

        <div className="footer-divider" />

        <div className="footer-bottom">
          <p className="footer-copyright">
            © 2026 Mahesh Mochi. All rights reserved.
          </p>

          <p className="footer-stack">
            Built with <span>React</span> · <span>TypeScript</span> · <span>Vite</span>
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="footer-top-pill"
            aria-label="Back to top"
          >
            <span>Top</span>
            <ArrowUp size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
