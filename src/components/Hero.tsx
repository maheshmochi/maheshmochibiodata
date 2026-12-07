import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { ArrowDown, Download, Github, Linkedin } from 'lucide-react';
import FloatingLaptopContainer from './FloatingLaptop';
import TerminalModal from './TerminalModal';
import WhatsAppIcon from './WhatsAppIcon';
import { scrollToSection } from '../utils/scrollToSection';
import { WHATSAPP_DISPLAY_NUMBER, WHATSAPP_URL } from '../utils/whatsapp';

const HERO_ROLES = [
  'Frontend Developer',
  'React.js Developer',
  'JavaScript Developer',
  'B.Sc. IT Student',
];

export default function Hero() {
  const { t } = useTranslation();

  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(110);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  useEffect(() => {
    let pauseTimeout: ReturnType<typeof setTimeout> | undefined;

    const ticker = setTimeout(() => {
      const i = loopNum % HERO_ROLES.length;
      const fullText = HERO_ROLES[i];

      setText(
        isDeleting
          ? fullText.substring(0, text.length - 1)
          : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 38 : 110);

      if (!isDeleting && text === fullText) {
        pauseTimeout = setTimeout(() => {
          setIsDeleting(true);
        }, 1600);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum((prev) => prev + 1);
      }
    }, typingSpeed);

    return () => {
      clearTimeout(ticker);
      if (pauseTimeout) clearTimeout(pauseTimeout);
    };
  }, [text, isDeleting, loopNum, typingSpeed]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 sm:pt-28 pb-14 sm:pb-16 px-5 sm:px-6 overflow-x-clip"
    >
      {/* Subtle Ambient Blue Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-[8%] -translate-y-1/2 w-[420px] h-[420px] rounded-full bg-[#8ab4f8]/[0.08] [.light_&]:bg-[#2563eb]/[0.06] blur-3xl -z-0"
      />

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center z-10">
        {/* LEFT SIDE: CONTENT (First on mobile & left on desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="lg:col-span-6 text-left relative z-10 order-1 flex flex-col items-start"
        >
          <p className="text-white/60 font-mono tracking-widest text-xs md:text-sm uppercase mb-3">
            {t('hero.greeting')}
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-display font-bold mb-4 tracking-tight text-white leading-[1.08]">
            Mahesh
            <br />
            <span className="text-gradient">Mochi</span>
          </h1>

          <div className="h-10 md:h-11 mb-5 flex items-center font-mono text-base sm:text-lg md:text-xl text-white/90">
            <span className="mr-3 text-[#8ab4f8] [.light_&]:text-[#2563eb]">
              &gt;
            </span>
            <span>{text}</span>
            <span
              aria-hidden="true"
              className="hero-cursor ml-1.5 inline-block w-2.5 h-5 bg-[#8ab4f8] [.light_&]:bg-[#2563eb] translate-y-0.5 rounded-[1px]"
            />
          </div>

          <p className="text-white/60 max-w-lg text-sm sm:text-base leading-relaxed mb-8">
            I&apos;m a B.Sc. IT student at HNGU passionate about Frontend
            Development. I build responsive web applications using React.js,
            JavaScript, HTML5, and CSS3 while continuously learning and
            improving through real-world projects.
          </p>

          {/* Consistent CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 w-full sm:w-auto">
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
                className="text-current opacity-75 group-hover:opacity-100 transition-opacity"
                aria-hidden="true"
              />
              <span>Resume</span>
            </a>
          </div>

          {/* Consistent Social Icons */}
          <div className="flex items-center gap-3 mt-7">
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

            <a
              href={WHATSAPP_URL}
              aria-label={`Chat on WhatsApp (${WHATSAPP_DISPLAY_NUMBER})`}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
            >
              <WhatsAppIcon size={18} aria-hidden={true} />
            </a>
          </div>
        </motion.div>

        {/* RIGHT SIDE: 3D LAPTOP (Underneath on mobile & right on desktop) */}
        <motion.div
          className="lg:col-span-6 h-[320px] sm:h-[400px] md:h-[450px] lg:h-[520px] w-full relative order-2"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: 'easeOut' }}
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
