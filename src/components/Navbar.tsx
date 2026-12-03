import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import {
  Globe,
  Menu,
  X,
  Sun,
  Moon,
  ChevronDown,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { scrollToSection } from '../utils/scrollToSection';
import './Navbar.css';

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);

  const languageRef = useRef<HTMLDivElement>(null);
  const currentLanguage = i18n.language.split('-')[0];

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'hi', label: 'Hindi' },
    { code: 'mr', label: 'Marathi' },
  ];

  const navLinks = [
    { name: t('nav.about'), href: '#about' },
    { name: t('nav.skills'), href: '#skills' },
    { name: t('nav.projects'), href: '#projects' },
    { name: t('nav.experience'), href: '#experience' },
    { name: t('nav.contact'), href: '#contact' },
  ];

  const mobileSectionLinks = [
    { name: 'Home', href: '#home' },
    { name: t('nav.about'), href: '#about' },
    { name: 'Journey', href: '#journey' },
    { name: t('nav.skills'), href: '#skills' },
    { name: t('nav.projects'), href: '#projects' },
    { name: 'Certificates', href: '#certificates' },
    { name: t('nav.experience'), href: '#experience' },
    { name: 'GitHub Activity', href: '#github' },
    { name: 'Terminal', href: '#terminal' },
    { name: 'Contact Form', href: '#contact-form' },
    { name: t('nav.contact'), href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        setLanguageOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: PointerEvent) => {
      if (
        languageRef.current &&
        !languageRef.current.contains(event.target as Node)
      ) {
        setLanguageOpen(false);
      }
    };

    document.addEventListener('pointerdown', handleOutsideClick);
    return () => document.removeEventListener('pointerdown', handleOutsideClick);
  }, []);

  const changeLanguage = (lng: string) => {
    void i18n.changeLanguage(lng);
    setLanguageOpen(false);
    setMobileOpen(false);
  };

  const handleNavigation = (href: string, fromMobile = false) => {
    setMobileOpen(false);
    setLanguageOpen(false);

    if (href.startsWith('#')) {
      scrollToSection(href, fromMobile ? 80 : 0);
    }
  };

  const themeLabel =
    theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">
        <a
          href="#home"
          className="navbar-logo"
          onClick={(e) => {
            e.preventDefault();
            handleNavigation('#home', mobileOpen);
          }}
          aria-label="Mahesh Mochi Home"
        >
          <div className="navbar-logo-icon">
            <span>M</span>
          </div>

          <div className="navbar-brand">
            <span className="brand-name">MAHESH</span>
            <span className="brand-role">DEVELOPER</span>
          </div>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavigation(link.href);
              }}
              className="nav-link"
            >
              {link.name}
              <span className="nav-link-line" />
            </a>
          ))}

          <div className="language-wrapper" ref={languageRef}>
            <button
              type="button"
              className={`nav-action language-trigger ${
                languageOpen ? 'action-active' : ''
              }`}
              onClick={() => setLanguageOpen((open) => !open)}
              aria-label="Change language"
              aria-expanded={languageOpen}
              aria-haspopup="menu"
            >
              <Globe size={16} />
              <span>{currentLanguage.toUpperCase()}</span>
              <ChevronDown
                size={14}
                className={languageOpen ? 'chevron-open' : ''}
              />
            </button>

            <AnimatePresence>
              {languageOpen && (
                <motion.div
                  className="language-dropdown"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.16 }}
                  role="menu"
                >
                  <div className="dropdown-heading">Select Language</div>

                  {languages.map((language) => (
                    <button
                      key={language.code}
                      type="button"
                      role="menuitem"
                      onClick={() => changeLanguage(language.code)}
                      className={`language-option ${
                        currentLanguage === language.code
                          ? 'language-selected'
                          : ''
                      }`}
                    >
                      <span>{language.label}</span>
                      {currentLanguage === language.code && (
                        <span className="language-check">✓</span>
                      )}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            className="nav-action theme-toggle"
            onClick={toggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </nav>

        <div className="mobile-actions">
          <button
            type="button"
            className="nav-action mobile-theme"
            onClick={toggleTheme}
            aria-label={themeLabel}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            type="button"
            className={`nav-action mobile-menu-button ${
              mobileOpen ? 'menu-active' : ''
            }`}
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            className="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
          >
            <nav className="mobile-nav-links" aria-label="Mobile navigation">
              {mobileSectionLinks.map((link, index) => (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => handleNavigation(link.href, true)}
                  className="mobile-nav-link"
                >
                  <span className="mobile-link-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span>{link.name}</span>
                  <ArrowUpRight size={16} className="mobile-link-arrow" />
                </button>
              ))}
            </nav>

            <div className="mobile-language">
              <div className="mobile-language-heading">
                <Globe size={15} />
                <span>Language</span>
              </div>

              <div className="mobile-language-options">
                {languages.map((language) => (
                  <button
                    key={language.code}
                    type="button"
                    onClick={() => changeLanguage(language.code)}
                    className={
                      currentLanguage === language.code
                        ? 'mobile-language-selected'
                        : ''
                    }
                  >
                    {language.code.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className="mobile-menu-footer">
              <div>
                <Sparkles size={14} />
                <span>MAHESH MOCHI · DEVELOPER</span>
              </div>

              <span className="mobile-status">
                <span />
                Available to connect
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
