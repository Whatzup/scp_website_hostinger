import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

interface ModalShellProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  maxWidthClass?: string;
  backdropClassName?: string;
  panelClassName?: string;
  closeButtonClassName?: string;
  closeButtonId?: string;
  closeAriaLabel?: string;
  animated?: boolean;
  showCloseButton?: boolean;
  zIndexClass?: string;
}

export default function ModalShell({
  isOpen,
  onClose,
  children,
  maxWidthClass = 'max-w-lg',
  backdropClassName = 'bg-[#001026]/85 backdrop-blur-md',
  panelClassName = 'bg-white rounded-2xl shadow-2xl border border-slate-200',
  closeButtonClassName = 'text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200',
  closeButtonId,
  closeAriaLabel = 'Close modal',
  animated = true,
  showCloseButton = true,
  zIndexClass = 'z-50',
}: ModalShellProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const panel = (
    <div
      className={`relative w-full ${maxWidthClass} max-h-[90vh] flex flex-col overflow-hidden z-10 ${panelClassName}`}
      onClick={(e) => e.stopPropagation()}
    >
      {showCloseButton && (
        <button
          type="button"
          onClick={onClose}
          id={closeButtonId}
          aria-label={closeAriaLabel}
          className={`absolute top-3.5 right-3.5 w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer z-30 ${closeButtonClassName}`}
        >
          <X className="w-5 h-5" />
        </button>
      )}
      {children}
    </div>
  );

  if (!animated) {
    if (!isOpen) return null;
    return (
      <div
        className={`fixed inset-0 ${zIndexClass} flex items-center justify-center p-4 overflow-y-auto ${backdropClassName}`}
        onClick={onClose}
        role="dialog"
        aria-modal="true"
      >
        {panel}
      </div>
    );
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className={`fixed inset-0 ${zIndexClass} flex items-center justify-center p-4 overflow-y-auto`}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className={`fixed inset-0 ${backdropClassName}`}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className={`relative w-full ${maxWidthClass} z-10 my-auto`}
          >
            {panel}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
