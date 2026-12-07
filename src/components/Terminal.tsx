import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { Terminal } from 'lucide-react';
import TerminalWindow from './TerminalWindow';

export default function TerminalSection() {
  const { t } = useTranslation();

  return (
    <section
      id="terminal"
      className="py-20 sm:py-24 relative px-4 sm:px-6 z-10 border-t border-white/[0.08] bg-[var(--section-alt)]"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="text-center mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-4 rounded-full border border-white/10 bg-white/[0.04] text-[#8ab4f8] [.light_&]:text-[#1a73e8] text-xs font-semibold tracking-wider uppercase">
            <Terminal size={14} aria-hidden="true" />
            <span>Interactive CLI</span>
          </div>

          <h2 className="text-3xl md:text-4xl font-display font-bold text-white">
            {t('terminal.title')}
          </h2>

          <p className="mt-3 text-sm sm:text-base text-white/60 max-w-xl mx-auto">
            {t('terminal.instruction')}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <TerminalWindow title="guest@mahesh-mochi:~" />
        </motion.div>
      </div>
    </section>
  );
}
