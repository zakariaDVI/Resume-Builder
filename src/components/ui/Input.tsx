import { forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes, type ReactNode } from 'react';
import { clsx } from 'clsx';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: ReactNode;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, icon, hint, className, id, ...rest }, ref) => {
    const inputId = id || rest.name;
    return (
      <div className="space-y-1.5">
        {label && (
          <label htmlFor={inputId} className="block text-xs font-medium text-slate-600 dark:text-slate-300">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">{icon}</span>
          )}
          <input
            ref={ref}
            id={inputId}
            className={clsx(
              'w-full h-11 rounded-xl bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-white/10 px-3.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 transition-all',
              'focus:outline-none focus:ring-2 focus:ring-accent/60 focus:border-accent/40',
              icon && 'pl-10',
              className,
            )}
            {...rest}
          />
        </div>
        {hint && <p className="text-xs text-slate-400">{hint}</p>}
      </div>
    );
  },
);
Input.displayName = 'Input';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, hint, className, id, ...rest }, ref) => {
    const tid = id || rest.name;
    return (
      <div className="space-y-1.5">
        {label && (
          <label htmlFor={tid} className="block text-xs font-medium text-slate-600 dark:text-slate-300">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={tid}
          className={clsx(
            'w-full rounded-xl bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-white/10 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 transition-all resize-y min-h-[90px]',
            'focus:outline-none focus:ring-2 focus:ring-accent/60 focus:border-accent/40',
            className,
          )}
          {...rest}
        />
        {hint && <p className="text-xs text-slate-400">{hint}</p>}
      </div>
    );
  },
);
Textarea.displayName = 'Textarea';
