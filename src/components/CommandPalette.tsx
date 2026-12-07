import { KeyboardEvent, ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import {
  ArrowUp,
  Award,
  Briefcase,
  Code2,
  Command,
  Compass,
  Copy,
  Download,
  FolderGit2,
  Github,
  Home,
  Languages,
  Mail,
  Moon,
  Search,
  Sparkles,
  Sun,
  Terminal,
  User,
  X,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { scrollToSection } from '../utils/scrollToSection';
import { WHATSAPP_DISPLAY_NUMBER, WHATSAPP_URL } from '../utils/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';
import TerminalModal from './TerminalModal';
import './commandPalette.css';

interface CommandAction {
  id: string;
  group: 'Navigation' | 'Connect & Resume' | 'Tools & Preferences';
  title: string;
  subtitle: string;
  tag: string;
  icon: ReactNode;
  run: () => void;
}

const EMAIL_ADDRESS = 'parmarmahesh.b1234@gmail.com';

export default function CommandPalette() {
  const { theme, toggleTheme } = useTheme();
  const { i18n } = useTranslation();

  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY;
      const maxScroll = doc.scrollHeight - doc.clientHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;

      setScrollProgress(ratio);
      setShowScrollTop(scrollTop > 320);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleGlobalKeyDown = (e: globalThis.KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setSelectedIndex(0);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = setTimeout(() => searchInputRef.current?.focus(), 60);

    return () => {
      document.body.style.overflow = previousOverflow;
      clearTimeout(focusTimer);
    };
  }, [isOpen]);

  const actions = useMemo<CommandAction[]>(() => {
    const currentLang = i18n.language.split('-')[0];
    const nextLang =
      currentLang === 'en' ? 'hi' : currentLang === 'hi' ? 'mr' : 'en';
    const nextLangLabel =
      nextLang === 'hi' ? 'Hindi' : nextLang === 'mr' ? 'Marathi' : 'English';

    const goTo = (selector: string) => {
      setIsOpen(false);
      scrollToSection(selector);
    };

    return [
      {
        id: 'nav-home',
        group: 'Navigation',
        title: 'Home',
        subtitle: 'Hero & 3D developer workspace',
        tag: '#home',
        icon: <Home size={16} aria-hidden="true" />,
        run: () => goTo('#home'),
      },
      {
        id: 'nav-about',
        group: 'Navigation',
        title: 'About Me',
        subtitle: 'Beyond the code & expertise',
        tag: '#about',
        icon: <User size={16} aria-hidden="true" />,
        run: () => goTo('#about'),
      },
      {
        id: 'nav-journey',
        group: 'Navigation',
        title: 'My Journey',
        subtitle: 'Education & learning timeline',
        tag: '#journey',
        icon: <Compass size={16} aria-hidden="true" />,
        run: () => goTo('#journey'),
      },
      {
        id: 'nav-skills',
        group: 'Navigation',
        title: 'Skills & Technologies',
        subtitle: 'Frontend, backend, databases & tools',
        tag: '#skills',
        icon: <Code2 size={16} aria-hidden="true" />,
        run: () => goTo('#skills'),
      },
      {
        id: 'nav-projects',
        group: 'Navigation',
        title: 'Featured Projects',
        subtitle: 'Live demos and repositories',
        tag: '#projects',
        icon: <FolderGit2 size={16} aria-hidden="true" />,
        run: () => goTo('#projects'),
      },
      {
        id: 'nav-certificates',
        group: 'Navigation',
        title: 'My Certificates',
        subtitle: 'Verified credentials & previews',
        tag: '#certificates',
        icon: <Award size={16} aria-hidden="true" />,
        run: () => goTo('#certificates'),
      },
      {
        id: 'nav-experience',
        group: 'Navigation',
        title: 'Experience & Education',
        subtitle: 'Technical development milestones',
        tag: '#experience',
        icon: <Briefcase size={16} aria-hidden="true" />,
        run: () => goTo('#experience'),
      },
      {
        id: 'nav-github',
        group: 'Navigation',
        title: 'GitHub Activity',
        subtitle: 'Live repositories & languages',
        tag: '#github',
        icon: <Github size={16} aria-hidden="true" />,
        run: () => goTo('#github'),
      },
      {
        id: 'nav-contact',
        group: 'Navigation',
        title: "Let's Connect",
        subtitle: 'Direct contact channels',
        tag: '#contact',
        icon: <Sparkles size={16} aria-hidden="true" />,
        run: () => goTo('#contact'),
      },
      {
        id: 'act-whatsapp',
        group: 'Connect & Resume',
        title: "Let's Talk on WhatsApp",
        subtitle: WHATSAPP_DISPLAY_NUMBER,
        tag: 'Chat',
        icon: <WhatsAppIcon size={16} aria-hidden={true} />,
        run: () => {
          setIsOpen(false);
          window.open(WHATSAPP_URL, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'act-copy-email',
        group: 'Connect & Resume',
        title: copiedEmail ? 'Email Copied!' : 'Copy Email Address',
        subtitle: EMAIL_ADDRESS,
        tag: 'Copy',
        icon: <Copy size={16} aria-hidden="true" />,
        run: () => {
          void navigator.clipboard?.writeText(EMAIL_ADDRESS);
          setCopiedEmail(true);
          setTimeout(() => setCopiedEmail(false), 1800);
        },
      },
      {
        id: 'act-email',
        group: 'Connect & Resume',
        title: 'Send Direct Email',
        subtitle: 'Open default mail app',
        tag: 'Mail',
        icon: <Mail size={16} aria-hidden="true" />,
        run: () => {
          setIsOpen(false);
          window.location.href = `mailto:${EMAIL_ADDRESS}`;
        },
      },
      {
        id: 'act-resume',
        group: 'Connect & Resume',
        title: 'Download Resume',
        subtitle: 'PDF resume (deep_resume.pdf)',
        tag: 'PDF',
        icon: <Download size={16} aria-hidden="true" />,
        run: () => {
          setIsOpen(false);
          const link = document.createElement('a');
          link.href = '/resume/deep_resume.pdf';
          link.download = 'Mahesh_Mochi_Resume.pdf';
          link.click();
        },
      },
      {
        id: 'pref-theme',
        group: 'Tools & Preferences',
        title: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        subtitle: `Currently using ${theme} theme`,
        tag: 'Theme',
        icon:
          theme === 'dark' ? (
            <Sun size={16} aria-hidden="true" />
          ) : (
            <Moon size={16} aria-hidden="true" />
          ),
        run: () => {
          toggleTheme();
        },
      },
      {
        id: 'pref-terminal',
        group: 'Tools & Preferences',
        title: 'Launch Interactive Terminal',
        subtitle: 'Open MaheshOS CLI modal',
        tag: 'CLI',
        icon: <Terminal size={16} aria-hidden="true" />,
        run: () => {
          setIsOpen(false);
          setIsTerminalOpen(true);
        },
      },
      {
        id: 'pref-lang',
        group: 'Tools & Preferences',
        title: `Switch Language to ${nextLangLabel}`,
        subtitle: `Current language: ${currentLang.toUpperCase()}`,
        tag: nextLang.toUpperCase(),
        icon: <Languages size={16} aria-hidden="true" />,
        run: () => {
          void i18n.changeLanguage(nextLang);
        },
      },
    ];
  }, [copiedEmail, i18n, theme, toggleTheme]);

  const filteredActions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleInputKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (filteredActions.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredActions.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(
        (prev) => (prev - 1 + filteredActions.length) % filteredActions.length
      );
    } else if (e.key === 'Enter') {
      e.preventDefault();
      filteredActions[selectedIndex]?.run();
    }
  };

  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - scrollProgress);

  const grouped = useMemo(() => {
    const groups: CommandAction['group'][] = [
      'Navigation',
      'Connect & Resume',
      'Tools & Preferences',
    ];
    return groups
      .map((group) => ({
        group,
        items: filteredActions.filter((item) => item.group === group),
      }))
      .filter((g) => g.items.length > 0);
  }, [filteredActions]);

  return (
    <>
      {/* Floating Quick Command & Scroll Progress Dock */}
      <div className="cmd-floating-dock">
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.2 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Scroll back to top"
              title="Back to top"
              className="cmd-scroll-btn"
            >
              <svg className="cmd-progress-ring" viewBox="0 0 46 46" aria-hidden="true">
                <circle
                  cx="23"
                  cy="23"
                  r={radius}
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.12"
                  strokeWidth="2.5"
                />
                <circle
                  cx="23"
                  cy="23"
                  r={radius}
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                />
              </svg>
              <ArrowUp size={17} aria-hidden="true" />
            </motion.button>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open quick command palette (Ctrl+K)"
          className="cmd-fab-btn"
        >
          <Command size={16} className="cmd-fab-icon" aria-hidden="true" />
          <span>Quick Menu</span>
          <kbd className="cmd-fab-kbd">Ctrl K</kbd>
        </button>
      </div>

      {/* Command Palette Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {isOpen && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label="Quick command palette"
                className="cmd-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                onClick={() => setIsOpen(false)}
              >
                <motion.div
                  className="cmd-dialog"
                  initial={{ opacity: 0, scale: 0.96, y: -10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -10 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="cmd-search-row">
                    <Search size={17} className="cmd-search-icon" aria-hidden="true" />
                    <input
                      ref={searchInputRef}
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      onKeyDown={handleInputKeyDown}
                      placeholder="Jump to section, toggle theme, WhatsApp, resume..."
                      className="cmd-search-input"
                      aria-label="Search commands"
                    />
                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      aria-label="Close command palette"
                      className="cmd-close-btn"
                    >
                      <X size={15} aria-hidden="true" />
                    </button>
                  </div>

                  <div className="cmd-results custom-scrollbar">
                    {grouped.length > 0 ? (
                      grouped.map((section) => (
                        <div key={section.group}>
                          <div className="cmd-group-label">{section.group}</div>
                          {section.items.map((item) => {
                            const flatIdx = filteredActions.indexOf(item);
                            const isSelected = flatIdx === selectedIndex;

                            return (
                              <button
                                key={item.id}
                                type="button"
                                onMouseEnter={() => setSelectedIndex(flatIdx)}
                                onClick={item.run}
                                className={`cmd-item ${
                                  isSelected ? 'is-selected' : ''
                                }`}
                              >
                                <div className="cmd-item-left">
                                  <span className="cmd-item-icon">{item.icon}</span>
                                  <div>
                                    <span className="cmd-item-title">
                                      {item.title}
                                    </span>
                                    <span className="cmd-item-sub">
                                      {item.subtitle}
                                    </span>
                                  </div>
                                </div>
                                <span className="cmd-item-tag">{item.tag}</span>
                              </button>
                            );
                          })}
                        </div>
                      ))
                    ) : (
                      <div className="cmd-empty">
                        No matching commands for &ldquo;{query}&rdquo;.
                      </div>
                    )}
                  </div>

                  <div className="cmd-footer">
                    <span>↑↓ Navigate · ↵ Run · Esc Close</span>
                    <span>Mahesh Portfolio CLI</span>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}

      <TerminalModal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
      />
    </>
  );
}
