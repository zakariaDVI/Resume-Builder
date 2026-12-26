import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun, Monitor } from 'lucide-react';
import { useTheme } from '../store/ThemeProvider';
import { useState, useRef, useEffect } from 'react';
import { clsx } from 'clsx';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const options = [
    { id: 'light' as const, label: 'Light', icon: <Sun size={15} /> },
    { id: 'dark' as const, label: 'Dark', icon: <Moon size={15} /> },
    { id: 'system' as const, label: 'System', icon: <Monitor size={15} /> },
  ];

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="h-10 w-10 rounded-xl glass flex items-center justify-center text-slate-700 dark:text-slate-200 hover:scale-105 transition-transform"
        aria-label="Toggle theme"
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={theme}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {theme === 'light' && <Sun size={18} />}
            {theme === 'dark' && <Moon size={18} />}
            {theme === 'system' && <Monitor size={18} />}
          </motion.span>
        </AnimatePresence>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-2 w-36 glass-strong rounded-2xl shadow-premium p-1.5 z-50"
          >
            {options.map((o) => (
              <button
                key={o.id}
                onClick={() => { setTheme(o.id); setOpen(false); }}
                className={clsx(
                  'w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm transition-colors',
                  theme === o.id ? 'bg-accent/15 text-accent font-medium' : 'text-slate-700 dark:text-slate-200 hover:bg-black/5 dark:hover:bg-white/10',
                )}
              >
                {o.icon}
                {o.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
