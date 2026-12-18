import React from 'react';

interface SwipeIndicatorProps {
  count: number;
  activeIndex: number;
  label: string;
  tone?: 'light' | 'dark';
}

export default function SwipeIndicator({
  count,
  activeIndex,
  label,
  tone = 'light',
}: SwipeIndicatorProps) {
  const isDark = tone === 'dark';

  return (
    <div className="flex md:hidden flex-col items-center justify-center gap-2 mt-2">
      <div className="flex items-center gap-1.5 select-none text-sm font-bold font-mono">
        {Array.from({ length: count }).map((_, idx) => (
          <span
            key={idx}
            className={`transition-all duration-300 ${
              activeIndex === idx
                ? isDark
                  ? 'text-emerald-400 scale-125 font-bold'
                  : 'text-[#1960a3] scale-125 font-bold'
                : isDark
                  ? 'text-slate-600'
                  : 'text-slate-300'
            }`}
          >
            {activeIndex === idx ? '●' : '○'}
          </span>
        ))}
      </div>
      <div className="flex items-center justify-center gap-1.5">
        <span className="text-[10px] font-mono text-slate-400">Swipe</span>
        <div
          className={`w-16 h-1 rounded-full overflow-hidden relative ${
            isDark ? 'bg-slate-800' : 'bg-slate-200'
          }`}
        >
          <div
            className={`absolute top-0 left-0 bottom-0 w-1/2 animate-[pulse_1.5s_infinite] ${
              isDark ? 'bg-emerald-400' : 'bg-[#1960a3]'
            }`}
          />
        </div>
        <span className="text-[10px] font-mono text-slate-400">{label}</span>
      </div>
    </div>
  );
}
