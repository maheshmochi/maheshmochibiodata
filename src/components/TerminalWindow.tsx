import { KeyboardEvent, useEffect, useRef, useState } from 'react';
import { RotateCcw, Terminal, X } from 'lucide-react';
import {
  INITIAL_TERMINAL_OUTPUT,
  TERMINAL_QUICK_COMMANDS,
  TerminalLine,
  resolveTerminalCommand,
} from '../utils/terminalCommands';
import './terminal.css';

interface TerminalWindowProps {
  title?: string;
  allowExit?: boolean;
  onClose?: () => void;
  autoFocus?: boolean;
  isModal?: boolean;
  className?: string;
}

/**
 * Shared Google-style interactive terminal window supporting dark and light themes.
 */
export default function TerminalWindow({
  title = 'guest@mahesh-mochi:~',
  allowExit = false,
  onClose,
  autoFocus = false,
  isModal = false,
  className = '',
}: TerminalWindowProps) {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState<TerminalLine[]>(() =>
    allowExit
      ? [
          ...INITIAL_TERMINAL_OUTPUT,
          { type: 'text', text: "Type 'exit' or press Esc to close." },
        ]
      : INITIAL_TERMINAL_OUTPUT
  );
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (autoFocus) {
      const timer = setTimeout(() => inputRef.current?.focus(), 100);
      return () => clearTimeout(timer);
    }
  }, [autoFocus]);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [output]);

  const handleCommand = (cmd: string) => {
    const { cleanCmd, result } = resolveTerminalCommand(cmd, { allowExit });

    if (cleanCmd !== '') {
      setHistory((prev) => [...prev, cleanCmd]);
      setHistoryIndex(-1);
    }

    if (result.action === 'exit') {
      onClose?.();
      return;
    }

    if (result.action === 'clear') {
      setOutput([]);
      return;
    }

    if (result.action === 'noop') {
      return;
    }

    const nextLines: TerminalLine[] = [];
    if (cleanCmd !== '') {
      nextLines.push({ type: 'cmd', text: `guest@mahesh-mochi:~$ ${cleanCmd}` });
    }
    if (result.line) {
      nextLines.push(result.line);
    }

    setOutput((prev) => [...prev, ...nextLines]);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp' && history.length > 0) {
      e.preventDefault();
      const nextIndex =
        historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIndex);
      setInput(history[nextIndex]);
    } else if (e.key === 'ArrowDown' && historyIndex !== -1) {
      e.preventDefault();
      if (historyIndex >= history.length - 1) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        const nextIndex = historyIndex + 1;
        setHistoryIndex(nextIndex);
        setInput(history[nextIndex]);
      }
    }
  };

  return (
    <div
      className={`terminal-window ${isModal ? 'flex flex-col' : ''} ${className}`.trim()}
    >
      <div className={`terminal-header ${isModal ? 'shrink-0' : ''}`}>
        <div className="terminal-dots">
          {onClose ? (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close terminal"
              className="terminal-dot terminal-dot-red cursor-pointer"
            />
          ) : (
            <span className="terminal-dot terminal-dot-red" aria-hidden="true" />
          )}
          <span className="terminal-dot terminal-dot-yellow" aria-hidden="true" />
          <span className="terminal-dot terminal-dot-green" aria-hidden="true" />
        </div>

        <div className="terminal-title-pill">
          {isModal ? (
            <Terminal
              size={13}
              className="text-[#8ab4f8] [.light_&]:text-[#1a73e8]"
              aria-hidden="true"
            />
          ) : (
            <span className="terminal-status-dot" aria-hidden="true" />
          )}
          <span>{title}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setOutput([]);
              inputRef.current?.focus();
            }}
            aria-label="Clear terminal output"
            className="terminal-action-btn"
          >
            <RotateCcw size={13} aria-hidden="true" />
            {!isModal && <span className="hidden sm:inline">Clear</span>}
          </button>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close terminal"
              className="terminal-action-btn"
            >
              <X size={14} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div
        ref={containerRef}
        onClick={() => inputRef.current?.focus()}
        className={`terminal-body custom-scrollbar ${isModal ? 'flex-1 !h-auto' : ''}`}
      >
        {output.map((line, i) => (
          <div key={i} className={`terminal-line terminal-line-${line.type}`}>
            {line.text}
          </div>
        ))}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleCommand(input);
            setInput('');
          }}
          className="terminal-prompt-row"
        >
          <span className="terminal-prompt-prefix">
            <span className="hidden sm:inline">guest@mahesh-mochi:~$</span>
            <span className="sm:hidden">~$</span>
          </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command..."
            className="terminal-input"
            autoComplete="off"
            spellCheck="false"
            aria-label="Terminal command"
          />
        </form>
      </div>

      <div
        className={`terminal-chips-bar ${isModal ? 'shrink-0' : ''}`}
        aria-label="Quick terminal commands"
      >
        <span className="terminal-chips-label">Quick run:</span>
        {TERMINAL_QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => {
              handleCommand(cmd);
              inputRef.current?.focus();
            }}
            className="terminal-chip"
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
