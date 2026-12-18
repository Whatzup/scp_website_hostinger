import React from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'center' | 'left';
  eyebrowClassName?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  barClassName?: string;
  spacingClassName?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  eyebrowClassName = 'bg-sky-100 text-[#1960a3] border border-sky-200',
  titleClassName = 'text-[#002045]',
  descriptionClassName = 'text-slate-600',
  barClassName = 'bg-[#1960a3]',
  spacingClassName = 'mb-16',
}: SectionHeaderProps) {
  const centered = align === 'center';

  return (
    <div className={`${centered ? 'text-center' : 'max-w-3xl'} ${spacingClassName} space-y-4`}>
      <span
        className={`font-black tracking-widest uppercase text-xs px-3 py-1 rounded-full font-mono inline-block ${eyebrowClassName}`}
      >
        {eyebrow}
      </span>
      <h2 className={`text-3xl sm:text-4xl font-extrabold font-sans tracking-tight ${titleClassName}`}>
        {title}
      </h2>
      {description && (
        <p
          className={`text-sm sm:text-base leading-relaxed ${centered ? 'max-w-2xl mx-auto' : ''} ${descriptionClassName}`}
        >
          {description}
        </p>
      )}
      <div className={`w-16 h-1 rounded ${barClassName} ${centered ? 'mx-auto' : ''}`} />
    </div>
  );
}
