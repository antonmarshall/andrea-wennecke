import React from 'react';
import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  title: string;
  eyebrow?: string;
  description?: string;
  align?: 'left' | 'center';
  id?: string;
  className?: string;
};

const SectionHeading = ({
  title,
  eyebrow,
  description,
  align = 'center',
  id,
  className,
}: SectionHeadingProps) => (
  <div
    className={cn(
      'mb-10 sm:mb-12',
      align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl',
      className
    )}
  >
    {eyebrow && (
      <p className="mb-3 text-sm font-medium tracking-[0.1em] text-brand-accent">
        {eyebrow}
      </p>
    )}
    <h2
      id={id}
      className="text-3xl font-semibold leading-tight tracking-tight text-brand-primary sm:text-4xl"
    >
      {title}
    </h2>
    {description && (
      <p className="mt-4 text-base leading-[1.8] text-[var(--text-secondary)] sm:text-lg">
        {description}
      </p>
    )}
  </div>
);

export default SectionHeading;
