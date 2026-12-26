import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger';
type Size = 'sm' | 'md' | 'lg' | 'icon';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  ripple?: boolean;
}

const variants: Record<Variant, string> = {
  primary: 'text-white shadow-glow bg-gradient-to-br from-accent to-accent-2 hover:shadow-premium',
  secondary: 'glass text-slate-800 dark:text-slate-100 hover:bg-white/80 dark:hover:bg-white/10',
  ghost: 'text-slate-700 dark:text-slate-200 hover:bg-black/5 dark:hover:bg-white/10',
  outline: 'border border-slate-300 dark:border-white/15 text-slate-800 dark:text-slate-100 hover:bg-black/5 dark:hover:bg-white/5',
  danger: 'text-white bg-gradient-to-br from-rose-500 to-red-600 hover:shadow-lg',
};

const sizes: Record<Size, string> = {
  sm: 'h-9 px-3.5 text-sm rounded-xl gap-1.5',
  md: 'h-11 px-5 text-sm rounded-2xl gap-2',
  lg: 'h-14 px-7 text-base rounded-2xl gap-2.5',
  icon: 'h-10 w-10 rounded-xl',
};

export const Button = forwardRef<HTMLButtonElement, Props>(
  ({ variant = 'primary', size = 'md', className, children, onClick, ripple = true, ...rest }, ref) => {
    const handleRipple = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (!ripple) { onClick?.(e); return; }
      const btn = e.currentTarget;
      const circle = document.createElement('span');
      const diameter = Math.max(btn.clientWidth, btn.clientHeight);
      circle.style.width = circle.style.height = `${diameter}px`;
      const rect = btn.getBoundingClientRect();
      circle.style.left = `${e.clientX - rect.left - diameter / 2}px`;
      circle.style.top = `${e.clientY - rect.top - diameter / 2}px`;
      circle.className = 'ripple-effect';
      btn.appendChild(circle);
      setTimeout(() => circle.remove(), 600);
      onClick?.(e);
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        onClick={handleRipple}
        className={clsx(
          'relative inline-flex items-center justify-center font-medium select-none transition-colors duration-200 ripple',
          variants[variant],
          sizes[size],
          'disabled:opacity-50 disabled:pointer-events-none',
          className,
        )}
        {...(rest as any)}
      >
        {children}
      </motion.button>
    );
  },
);
Button.displayName = 'Button';
