import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import {
  Terminal,
  Code2,
  Database,
  Rocket,
  Sparkles,
  ArrowUpRight,
  GraduationCap,
  Braces,
  Zap,
} from 'lucide-react';
import { scrollToSection } from '../utils/scrollToSection';

const cards = [
  {
    number: '01',
    icon: Terminal,
    title: 'Frontend Engineering',
    desc: 'Building modern, responsive, and interactive interfaces using React.js, JavaScript, HTML5, and CSS3.',
    tags: ['React.js', 'JavaScript', 'Tailwind CSS'],
  },
  {
    number: '02',
    icon: Code2,
    title: 'Modern Web Development',
    desc: 'Creating seamless web experiences with reusable components, modern UI architecture, and clean layouts.',
    tags: ['UI/UX', 'Responsive UI', 'Components'],
  },
  {
    number: '03',
    icon: Database,
    title: 'Backend & Database',
    desc: 'Working with PHP and MySQL to develop functional applications with authentication and database integration.',
    tags: ['PHP', 'MySQL', 'API'],
  },
  {
    number: '04',
    icon: Rocket,
    title: 'Learning & Building',
    desc: 'Exploring new technologies, strengthening programming fundamentals, and building real-world projects.',
    tags: ['DSA', 'Problem Solving', 'Projects'],
  },
];

export default function About() {
  const { t } = useTranslation();

  return (
    <section
      id="about"
      className="relative z-10 overflow-hidden px-6 py-24 border-t border-white/[0.06]"
    >
      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.04] mb-6">
            <Sparkles size={14} className="text-[#60a5fa] [.light_&]:text-[#2563eb]" />
            <span className="text-[11px] tracking-[0.18em] uppercase font-semibold text-white/75">
              About Me / Developer
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight mb-5">
            {t('about.title')}
            <br />
            <span className="text-gradient">Beyond The Code.</span>
          </h2>

          <p className="text-white/60 text-base leading-[1.8]">
            I&apos;m Mahesh Mochi, a B.Sc. IT student at Hemchandracharya North
            Gujarat University (HNGU), graduating in 2027. I&apos;m passionate
            about Frontend Development and enjoy building modern, responsive web
            applications using React.js and JavaScript. I&apos;m continuously
            strengthening my programming fundamentals, learning Data Structures
            and Algorithms (DSA), and improving my skills through real-world
            projects.
          </p>

          <div className="flex flex-wrap justify-center items-center gap-3 mt-7">
            <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.04] border border-white/10">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-xs text-white/75 font-medium">
                Currently Learning &amp; Building
              </span>
            </div>

            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/10">
              <GraduationCap size={15} className="text-[#60a5fa] [.light_&]:text-[#2563eb]" />
              <span className="text-xs text-white/75 font-medium">
                B.Sc. IT · HNGU · 2027
              </span>
            </div>
          </div>
        </motion.div>

        {/* Developer Code Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl mx-auto mb-20"
        >
          <div className="glass-panel rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.08]">
              <div className="flex gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-500/70" />
              </div>
              <span className="text-xs text-white/40 font-mono">
                developer.ts
              </span>
              <Braces size={16} className="text-[#60a5fa] [.light_&]:text-[#2563eb]" />
            </div>

            <div className="p-6 md:p-8 font-mono text-sm md:text-base leading-8 overflow-x-auto">
              <p className="text-white/35">// A little about me</p>
              <p>
                <span className="text-[#60a5fa] [.light_&]:text-[#2563eb]">const</span>{' '}
                <span className="text-white">developer</span>{' '}
                <span className="text-white/70">= {'{'}</span>
              </p>
              <p className="pl-6">
                <span className="text-white/60">name: </span>
                <span className="text-emerald-400 [.light_&]:text-emerald-700">&quot;Mahesh Mochi&quot;</span>,
              </p>
              <p className="pl-6">
                <span className="text-white/60">role: </span>
                <span className="text-emerald-400 [.light_&]:text-emerald-700">&quot;Frontend Developer&quot;</span>,
              </p>
              <p className="pl-6">
                <span className="text-white/60">education: </span>
                <span className="text-emerald-400 [.light_&]:text-emerald-700">&quot;B.Sc. IT&quot;</span>,
              </p>
              <p className="pl-6">
                <span className="text-white/60">passion: </span>
                <span className="text-emerald-400 [.light_&]:text-emerald-700">&quot;Building Experiences&quot;</span>,
              </p>
              <p className="pl-6">
                <span className="text-white/60">mindset: </span>
                <span className="text-emerald-400 [.light_&]:text-emerald-700">&quot;Always Learning&quot;</span>
              </p>
              <p className="text-white/70">{'};'}</p>
            </div>
          </div>
        </motion.div>

        {/* Expertise Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <div>
            <p className="text-[#60a5fa] [.light_&]:text-[#2563eb] text-xs tracking-[0.2em] uppercase font-semibold mb-2">
              What I Do
            </p>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-white">
              My Expertise<span className="text-[#2563eb]">.</span>
            </h3>
          </div>

          <p className="text-sm text-white/50 max-w-sm leading-relaxed">
            Exploring technologies and turning creative ideas into meaningful
            digital experiences.
          </p>
        </div>

        {/* Expertise Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map((card, idx) => {
            const Icon = card.icon;

            return (
              <motion.article
                key={card.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-panel group rounded-2xl p-6 hover:-translate-y-1 hover:border-white/20 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-7">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center border border-white/10 bg-white/[0.04] text-[#60a5fa] [.light_&]:text-[#2563eb] transition-transform duration-200 group-hover:scale-105">
                      <Icon size={21} strokeWidth={1.75} />
                    </div>

                    <span className="text-xs font-mono text-white/35">
                      /{card.number}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-white mb-2.5">
                    {card.title}
                  </h4>

                  <p className="text-sm text-white/55 leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-white/[0.06]">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono text-white/60 px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mt-16 glass-panel rounded-2xl p-8 md:p-10"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-[#60a5fa] [.light_&]:text-[#2563eb] text-xs tracking-[0.16em] uppercase font-semibold mb-2">
                <Zap size={14} />
                <span>Have an idea?</span>
              </div>

              <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">
                Let&apos;s Build Something Amazing.
              </h3>

              <p className="text-sm text-white/55">
                Turning imagination into interactive digital experiences.
              </p>
            </div>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#contact');
              }}
              className="btn-primary whitespace-nowrap"
            >
              Let&apos;s Connect
              <ArrowUpRight size={17} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
