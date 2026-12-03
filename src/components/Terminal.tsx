import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { Terminal } from 'lucide-react';

export default function TerminalSection() {
  const { t } = useTranslation();

  const [input, setInput] = useState('');
  const [output, setOutput] = useState<
    { type: 'cmd' | 'text'; text: string }[]
  >([
    { type: 'text', text: 'Welcome to MaheshOS v1.0.0' },
    { type: 'text', text: "Type 'help' to see available commands." },
  ]);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [output]);

  const handleCommand = (cmd: string) => {
    const cleanCmd = cmd.trim().toLowerCase();

    if (cleanCmd !== '') {
      setOutput((prev) => [
        ...prev,
        { type: 'cmd', text: `guest@mahesh-mochi:~$ ${cleanCmd}` },
      ]);
    }

    let response = '';

    switch (cleanCmd) {
      case 'help':
        response =
          'Available commands: about, skills, projects, contact, education, github, clear';
        break;
      case 'about':
        response =
          'Mahesh Mochi - Frontend Developer and B.Sc. IT student at HNGU.\nBuilding responsive web applications with React.js, JavaScript, HTML5 and CSS3.';
        break;
      case 'skills':
        response =
          '> Frontend: React.js, JavaScript, HTML5, CSS3\n> Backend: PHP, MySQL\n> Programming: Java, C, C++\n> Tools: Git, GitHub, VS Code\n> Learning: OOPs, DSA';
        break;
      case 'projects':
        response =
          '1. React.js Portfolio Website\n2. Curtain & Craft\n3. Hemani Beauty Parlour\n4. Kaprupura Online Travels';
        break;
      case 'education':
        response =
          'B.Sc. Information Technology\nHemchandracharya North Gujarat University (HNGU)\nExpected Graduation: 2027';
        break;
      case 'contact':
        response =
          'Email: parmarmahesh.b1234@gmail.com\nGitHub: github.com/maheshmochi\nLinkedIn: linkedin.com/in/maheshmochi';
        break;
      case 'github':
        response =
          'GitHub: github.com/maheshmochi\nBuilding projects and learning in public.';
        break;
      case 'clear':
        setOutput([]);
        return;
      case '':
        return;
      default:
        response = `Command not found: ${cleanCmd}. Type 'help' for available commands.`;
    }

    setOutput((prev) => [...prev, { type: 'text', text: response }]);
  };

  return (
    <section
      id="terminal"
      className="py-24 relative px-6 z-10 border-t border-white/[0.08] bg-[var(--section-alt)]"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white flex items-center justify-center gap-3">
            <Terminal size={28} className="text-[#60a5fa] [.light_&]:text-[#2563eb]" />
            {t('terminal.title')}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="rounded-2xl overflow-hidden border border-white/10 [.light_&]:border-slate-200 shadow-xl"
        >
          <div className="bg-[#131a26] px-4 py-3 flex items-center border-b border-white/10">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-slate-600" />
              <div className="w-3 h-3 rounded-full bg-slate-600" />
              <div className="w-3 h-3 rounded-full bg-slate-600" />
            </div>

            <div className="flex-1 text-center text-xs text-slate-400 font-mono">
              guest@mahesh-mochi:~
            </div>
          </div>

          <div
            ref={containerRef}
            className="bg-[#0b0f17] p-6 font-mono text-sm h-80 overflow-y-auto custom-scrollbar"
          >
            {output.map((line, i) => (
              <div
                key={i}
                className={`mb-2 ${
                  line.type === 'cmd'
                    ? 'text-[#60a5fa]'
                    : 'text-slate-300 whitespace-pre-wrap leading-relaxed'
                }`}
              >
                {line.text}
              </div>
            ))}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleCommand(input);
                setInput('');
              }}
              className="flex items-center text-[#60a5fa] mt-2"
            >
              <span className="mr-2 whitespace-nowrap">
                guest@mahesh-mochi:~$
              </span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-transparent outline-none border-none text-slate-200 min-w-0"
                autoComplete="off"
                spellCheck="false"
                aria-label="Terminal command"
              />
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
