import { motion } from 'framer-motion';
import { FileText, Github, Linkedin, Heart, ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';

const PORTFOLIO_URL = 'https://github.com/ZakariaOULGHAZI';

function AnimatedName() {
  return (
    <a
      href={PORTFOLIO_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative inline-block font-semibold"
      aria-label="Zakaria OULGHAZI portfolio"
    >
      <span className="gradient-text animate-gradient transition-transform duration-300 group-hover:scale-105 inline-block">
        Zakaria OULGHAZI
      </span>
      <span className="absolute left-0 -bottom-0.5 h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-accent to-accent-2 transition-transform duration-300 group-hover:scale-x-100 rounded-full" />
      <span className="absolute inset-0 -z-10 rounded-lg opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-60 bg-gradient-to-r from-accent/40 to-accent-2/40" />
    </a>
  );
}

function SocialIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      whileHover={{ y: -3, scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="h-10 w-10 rounded-xl glass flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-accent transition-colors"
    >
      {children}
    </motion.a>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <motion.button
      initial={false}
      animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.6, pointerEvents: visible ? 'auto' : 'none' }}
      transition={{ duration: 0.25 }}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-6 left-6 z-40 h-12 w-12 rounded-2xl bg-gradient-to-br from-accent to-accent-2 text-white flex items-center justify-center shadow-glow hover:shadow-premium transition-shadow"
    >
      <ArrowUp size={20} />
    </motion.button>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <>
      <motion.footer
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative mt-10 border-t border-white/40 dark:border-white/10"
      >
        {/* gradient backdrop */}
        <div
          className="absolute inset-0 -z-10 opacity-70 dark:opacity-40"
          style={{ background: 'linear-gradient(180deg, transparent, rgb(var(--accent) / 0.08), rgb(var(--accent-2) / 0.08))' }}
        />
        <div className="glass">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10">
            <div className="flex flex-col items-center gap-6 text-center">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-accent to-accent-2 flex items-center justify-center text-white shadow-glow">
                  <FileText size={18} />
                </div>
                <span className="font-display font-bold text-lg text-slate-900 dark:text-white">Resumé</span>
              </div>

              <div className="flex items-center gap-3">
                <SocialIcon href="https://github.com/zakariaDVI" label="GitHub">
                  <Github size={18} />
                </SocialIcon>
                <SocialIcon href="https://www.linkedin.com/in/zakaria-oulghazi-a83b30301/?locale=en_US" label="LinkedIn">
                  <Linkedin size={18} />
                </SocialIcon>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-300">
                © {year} Resume Builder. All Rights Reserved.
              </p>

              <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1.5 flex-wrap justify-center">
                Developed
                by <AnimatedName />
              </p>
            </div>
          </div>
        </div>
      </motion.footer>
      <BackToTop />
    </>
  );
}
