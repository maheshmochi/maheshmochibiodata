import { Suspense, useEffect } from 'react';
import { MotionConfig } from 'motion/react';

import Navbar from './components/Navbar';
import CommandPalette from './components/CommandPalette';

import Hero from './components/Hero';
import About from './components/About';
import Journey from './components/Journey';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Experience from './components/Experience';
import GitHubSection from './components/GitHubSection';
import TerminalSection from './components/Terminal';
import ContactForm from './components/ContactForm';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Scene3D from './components/Scene3D';

import { ThemeProvider } from './context/ThemeContext';

import './i18n';

export default function App() {
  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }

    window.scrollTo(0, 0);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <div className="relative min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300">
          <Suspense fallback={null}>
            <Scene3D />
          </Suspense>

          <Navbar />

          <CommandPalette />

          <main className="relative">
            <Hero />
            <About />
            <Journey />
            <Skills />
            <Projects />
            <Certificates />
            <Experience />
            <GitHubSection />
            <TerminalSection />
            <ContactForm />
            <Contact />
          </main>

          <Footer />
        </div>
      </ThemeProvider>
    </MotionConfig>
  );
}
