import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Terminal } from 'lucide-react';

interface TerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TerminalModal({ isOpen, onClose }: TerminalModalProps) {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState<
    { type: 'cmd' | 'text'; text: string }[]
  >([
    { type: 'text', text: 'Welcome to MaheshOS v1.0.0 (Interactive Mode)' },
    {
      type: 'text',
      text: "Type 'help' to see available commands. Type 'exit' to close.",
    },
  ]);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 100);

      if (containerRef.current) {
        containerRef.current.scrollTop = containerRef.current.scrollHeight;
      }
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, output]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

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
          'Available commands: about, skills, projects, education, contact, github, clear, exit';
        break;
      case 'about':
        response =
          'Mahesh Mochi - Frontend Developer and B.Sc. IT student at HNGU.\nBuilding responsive web applications using React.js, JavaScript, HTML5 and CSS3.';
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
      case 'exit':
        onClose();
        return;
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
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-12"
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

          <motion.div
            initial={{ scale: 0.96, y: 12, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.96, y: 12, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-4xl h-[80vh] md:h-[70vh] rounded-2xl overflow-hidden border border-white/15 shadow-2xl flex flex-col bg-[#0b0f17]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#131a26] px-4 py-3 flex items-center border-b border-white/10 shrink-0">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close terminal"
                  className="w-3 h-3 rounded-full bg-slate-600 hover:bg-red-500 transition-colors"
                />
                <div className="w-3 h-3 rounded-full bg-slate-600" />
                <div className="w-3 h-3 rounded-full bg-slate-600" />
              </div>

              <div className="flex-1 text-center flex justify-center items-center gap-2 text-sm text-slate-300 font-mono">
                <Terminal size={14} className="text-[#60a5fa]" />
                mahesh-terminal
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close terminal"
                className="text-slate-400 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div
              ref={containerRef}
              className="bg-[#0b0f17] p-6 font-mono text-sm sm:text-base flex-1 overflow-y-auto custom-scrollbar"
              onClick={() => inputRef.current?.focus()}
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
                <span className="mr-2 shrink-0">guest@mahesh-mochi:~$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="flex-1 bg-transparent outline-none border-none text-slate-200 min-w-0"
                  autoComplete="off"
                  spellCheck="false"
                  aria-label="Terminal command"
                />
              </form>

              <div className="h-4" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
