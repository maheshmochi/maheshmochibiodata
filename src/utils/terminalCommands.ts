import { WHATSAPP_DISPLAY_NUMBER } from './whatsapp';

export interface TerminalLine {
  type: 'cmd' | 'text' | 'error' | 'accent';
  text: string;
}

export const INITIAL_TERMINAL_OUTPUT: TerminalLine[] = [
  { type: 'accent', text: 'Welcome to MaheshOS v1.0.0' },
  { type: 'text', text: "Type 'help' or click a command chip below to explore." },
];

export const TERMINAL_QUICK_COMMANDS = [
  'help',
  'about',
  'skills',
  'projects',
  'education',
  'contact',
  'github',
] as const;

export interface CommandResult {
  action: 'output' | 'clear' | 'exit' | 'noop';
  line?: TerminalLine;
}

/**
 * Resolves a terminal command string into an output line or control action.
 */
export function resolveTerminalCommand(
  rawCmd: string,
  options: { allowExit?: boolean } = {}
): { cleanCmd: string; result: CommandResult } {
  const cleanCmd = rawCmd.trim().toLowerCase();

  switch (cleanCmd) {
    case 'help':
      return {
        cleanCmd,
        result: {
          action: 'output',
          line: {
            type: 'text',
            text: options.allowExit
              ? 'Available commands: about, skills, projects, education, contact, github, clear, exit'
              : 'Available commands: about, skills, projects, contact, education, github, clear',
          },
        },
      };
    case 'about':
      return {
        cleanCmd,
        result: {
          action: 'output',
          line: {
            type: 'text',
            text: 'Mahesh Mochi - Frontend Developer and B.Sc. IT student at HNGU.\nBuilding responsive web applications with React.js, JavaScript, HTML5 and CSS3.',
          },
        },
      };
    case 'skills':
      return {
        cleanCmd,
        result: {
          action: 'output',
          line: {
            type: 'text',
            text: '> Frontend: React.js, JavaScript, HTML5, CSS3\n> Backend: PHP, MySQL\n> Programming: Java, C, C++\n> Tools: Git, GitHub, VS Code\n> Learning: OOPs, DSA',
          },
        },
      };
    case 'projects':
      return {
        cleanCmd,
        result: {
          action: 'output',
          line: {
            type: 'text',
            text: '1. React.js Portfolio Website\n2. CraveBit – Food Delivery Management System (https://cravebitonline.freedev.app/)',
          },
        },
      };
    case 'education':
      return {
        cleanCmd,
        result: {
          action: 'output',
          line: {
            type: 'text',
            text: 'B.Sc. Information Technology\nHemchandracharya North Gujarat University (HNGU)\nExpected Graduation: 2027',
          },
        },
      };
    case 'contact':
      return {
        cleanCmd,
        result: {
          action: 'output',
          line: {
            type: 'text',
            text: `Email: parmarmahesh.b1234@gmail.com\nWhatsApp: ${WHATSAPP_DISPLAY_NUMBER}\nGitHub: github.com/maheshmochi\nLinkedIn: linkedin.com/in/maheshmochi`,
          },
        },
      };
    case 'github':
      return {
        cleanCmd,
        result: {
          action: 'output',
          line: {
            type: 'text',
            text: 'GitHub: github.com/maheshmochi\nBuilding projects and learning in public.',
          },
        },
      };
    case 'clear':
      return { cleanCmd, result: { action: 'clear' } };
    case 'exit':
      if (options.allowExit) {
        return { cleanCmd, result: { action: 'exit' } };
      }
      return {
        cleanCmd,
        result: {
          action: 'output',
          line: {
            type: 'error',
            text: `Command not found: ${cleanCmd}. Type 'help' for available commands.`,
          },
        },
      };
    case '':
      return { cleanCmd, result: { action: 'noop' } };
    default:
      return {
        cleanCmd,
        result: {
          action: 'output',
          line: {
            type: 'error',
            text: `Command not found: ${cleanCmd}. Type 'help' for available commands.`,
          },
        },
      };
  }
}
