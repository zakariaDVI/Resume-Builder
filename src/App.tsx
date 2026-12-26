import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText } from 'lucide-react';
import { ThemeProvider } from './store/ThemeProvider';
import { ToastProvider } from './store/ToastProvider';
import { ToastViewport } from './components/ui/Toast';
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { EditorPage } from './pages/EditorPage';

function Splash() {
  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-white dark:bg-[#07060d]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-col items-center gap-5">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 14 }}
          className="relative"
        >
          <div className="h-20 w-20 rounded-3xl bg-gradient-to-br from-accent to-accent-2 flex items-center justify-center text-white shadow-glow">
            <FileText size={36} />
          </div>
          <motion.div
            className="absolute inset-0 rounded-3xl bg-gradient-to-br from-accent to-accent-2 blur-xl opacity-60"
            animate={{ scale: [1, 1.2, 1], opacity: [0.6, 0.3, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center"
        >
          <div className="font-display font-bold text-2xl text-slate-900 dark:text-white">Resumé</div>
          <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">Premium Resume Builder</div>
        </motion.div>
        <motion.div
          className="h-1 w-32 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden"
        >
          <motion.div
            className="h-full bg-gradient-to-r from-accent to-accent-2 rounded-full"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><LandingPage /></PageWrapper>} />
        <Route path="/dashboard" element={<PageWrapper><DashboardPage /></PageWrapper>} />
        <Route path="/editor/:id" element={<PageWrapper><EditorPage /></PageWrapper>} />
        <Route path="*" element={<PageWrapper><LandingPage /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShowSplash(false), 1500);
    return () => clearTimeout(t);
  }, []);

  // Apply accent color from a stored setting if present
  useEffect(() => {
    const applyAccent = () => {
      try {
        const raw = localStorage.getItem('resume-builder::resumes::v1');
        if (!raw) return;
        const arr = JSON.parse(raw);
        if (Array.isArray(arr) && arr[0]?.style?.accentColor) {
          const hex = arr[0].style.accentColor.replace('#', '');
          const r = parseInt(hex.slice(0, 2), 16);
          const g = parseInt(hex.slice(2, 4), 16);
          const b = parseInt(hex.slice(4, 6), 16);
          document.documentElement.style.setProperty('--accent', `${r} ${g} ${b}`);
        }
      } catch {}
    };
    applyAccent();
    window.addEventListener('storage', applyAccent);
    return () => window.removeEventListener('storage', applyAccent);
  }, []);

  return (
    <ThemeProvider>
      <ToastProvider>
        <AnimatePresence>
          {showSplash && <Splash />}
        </AnimatePresence>
        <BrowserRouter>
          <AnimatedRoutes />
        </BrowserRouter>
        <ToastViewport />
      </ToastProvider>
    </ThemeProvider>
  );
}
