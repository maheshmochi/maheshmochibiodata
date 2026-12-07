import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import TerminalWindow from './TerminalWindow';

interface TerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TerminalModal({ isOpen, onClose }: TerminalModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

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
          <div className="absolute inset-0 bg-black/65 [.light_&]:bg-slate-900/40 backdrop-blur-sm" />

          <motion.div
            initial={{ scale: 0.96, y: 12, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.96, y: 12, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <TerminalWindow
              title="mahesh-terminal"
              allowExit
              onClose={onClose}
              autoFocus={isOpen}
              isModal
              className="h-[80vh] md:h-[70vh]"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
