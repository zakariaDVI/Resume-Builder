import { clsx } from 'clsx';
import type { ReactNode } from 'react';

export function Tooltip({ children, label, side = 'top' }: { children: ReactNode; label: string; side?: 'top' | 'bottom' | 'left' | 'right' }) {
  const pos = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2',
  }[side];
  return (
    <span className="group relative inline-flex">
      {children}
      <span
        className={clsx(
          'pointer-events-none absolute z-50 px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-900 text-white dark:bg-white dark:text-slate-900 opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap shadow-lg',
          pos,
        )}
      >
        {label}
      </span>
    </span>
  );
}
