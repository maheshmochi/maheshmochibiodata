import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { ArrowDown, Github, Linkedin, Download } from 'lucide-react';
import FloatingLaptopContainer from './FloatingLaptop';
import TerminalModal from './TerminalModal';
import { scrollToSection } from '../utils/scrollToSection';

export default function Hero() {
  const { t } = useTranslation();

  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(120);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  const roles = [
    'Frontend Developer',
    'React.js Developer',
    'JavaScript Developer',
    'B.Sc. IT Student',
  ];

  useEffect(() => {
    const ticker = setTimeout(() => {
      const i = loopNum % roles.length;
      const fullText = roles[i];

      setText(
        isDeleting
          ? fullText.substring(0, text.length - 1)
          : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 35 : 120);

      if (!isDeleting && text === fullText) {
        setTimeout(() => {
          setIsDeleting(true);
        }, 1600);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum((prev) => prev + 1);
      }
    }, typingSpeed);

    return () => clearTimeout(ticker);
  }, [text, isDeleting]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-6"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center z-10">
        {/* LEFT SIDE: CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="text-left relative z-10 order-2 lg:order-1 flex flex-col items-start pt-6 lg:pt-0"
        >
          <p className="text-white/60 font-mono tracking-widest text-xs md:text-sm uppercase mb-3">
            {t('hero.greeting')}
          </p>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-4 tracking-tight text-white leading-[1.08]">
            Mahesh
            <br />
            <span className="text-gradient">Mochi</span>
          </h1>

          <div className="h-10 md:h-11 mb-6 flex items-center font-mono text-base md:text-xl text-white/90">
            <span className="mr-3 text-[#60a5fa] [.light_&]:text-[#2563eb]">
              &gt;
            </span>
            <span>{text}</span>
            <span className="ml-1 inline-block w-2.5 h-5 bg-[#2563eb] translate-y-0.5" />
          </div>

          <p className="text-white/60 max-w-md text-base leading-relaxed mb-8">
            I’m a B.Sc. IT student at HNGU passionate about Frontend Development.
            I build responsive web applications using React.js, JavaScript,
            HTML5, and CSS3 while continuously learning and improving through
            real-world projects.
          </p>

          {/* Consistent Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#projects');
              }}
              className="btn-primary"
            >
              {t('hero.cta')}
            </a>

            <a
              href="/resume/deep_resume.pdf"
              download
              className="btn-secondary group"
            >
              <Download
                size={17}
                className="text-white/70 group-hover:text-white transition-colors"
              />
              Resume
            </a>
          </div>

          {/* Consistent Social Icons */}
          <div className="flex gap-3 mt-7">
            <a
              href="https://github.com/maheshmochi"
              aria-label="GitHub Profile"
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
            >
              <Github size={18} aria-hidden="true" />
            </a>

            <a
              href="https://www.linkedin.com/in/maheshmochi"
              aria-label="LinkedIn Profile"
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
            >
              <Linkedin size={18} aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* RIGHT SIDE: 3D LAPTOP */}
        <motion.div
          className="h-[46vh] lg:h-[74vh] w-full relative order-1 lg:order-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
        >
          <FloatingLaptopContainer
            onLaptopClick={() => setIsTerminalOpen(true)}
          />
        </motion.div>
      </div>

      <button
        type="button"
        aria-label="Scroll to About section"
        className="hidden sm:inline-flex absolute bottom-6 left-1/2 -translate-x-1/2 text-white/40 cursor-pointer hover:text-white transition-colors"
        onClick={() => scrollToSection('#about')}
      >
        <ArrowDown size={22} />
      </button>

      <TerminalModal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
      />
    </section>
  );
}
