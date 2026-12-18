import React from 'react';

interface SwipeHintProps {
  label: string;
  align?: 'center' | 'left';
}

export default function SwipeHint({ label, align = 'left' }: SwipeHintProps) {
  return (
    <p
      className={`text-[10px] font-mono text-slate-400 mb-2 md:hidden flex items-center gap-1 ${
        align === 'center' ? 'text-center justify-center' : ''
      }`}
    >
      <span>{label}</span>
      <span className="animate-pulse">→</span>
    </p>
  );
}
