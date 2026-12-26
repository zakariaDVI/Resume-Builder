import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, Download, Save, Settings, Eye, Sparkles, ChevronLeft, ChevronRight,
  Plus, Check, Loader2, PartyPopper, Undo2, Redo2, Upload,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Tooltip } from '../components/ui/Tooltip';
import { MeshBackground } from '../components/MeshBackground';
import { ThemeToggle } from '../components/ThemeToggle';
import { ResumePreview } from '../components/preview/ResumePreview';
import { CustomizePanel } from '../components/editor/CustomizePanel';
import { ScorePanel } from '../components/editor/ScorePanel';
import { SECTION_COMPONENTS } from '../components/editor/Sections';
import { useResumesStore } from '../store/useResumesStore';
import { useToast } from '../store/ToastProvider';
import { exportResumeJSON, sectionLabel } from '../lib/resumeScore';
import { exportElementToPDF } from '../lib/pdf';
import { type SectionKey, type ResumeData, type ResumeStyle } from '../types';

const ALL_SECTIONS: SectionKey[] = ['personal', 'summary', 'experience', 'education', 'skills', 'projects', 'certificates', 'languages', 'awards', 'volunteer', 'references', 'interests', 'socials', 'custom'];

export function EditorPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { resumes, upsert } = useResumesStore();
  const { push } = useToast();

  const resume = resumes.find((r) => r.id === id);

  const [data, setData] = useState<ResumeData | null>(resume?.data ?? null);
  const [style, setStyle] = useState<ResumeStyle | null>(resume?.style ?? null);
  const [name, setName] = useState(resume?.name ?? '');
  const [showCustomize, setShowCustomize] = useState(false);
  const [showScore, setShowScore] = useState(true);
  const [showSections, setShowSections] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const [saved, setSaved] = useState(true);
  const [scale, setScale] = useState(0.7);
  const [history, setHistory] = useState<{ data: ResumeData; style: ResumeStyle }[]>([]);
  const [future, setFuture] = useState<{ data: ResumeData; style: ResumeStyle }[]>([]);

  const previewRef = useRef<HTMLDivElement>(null);
  const exportNodeRef = useRef<HTMLDivElement>(null);
  const autosaveTimer = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Sync if resume id changes
  useEffect(() => {
    if (resume) {
      setData(resume.data);
      setStyle(resume.style);
      setName(resume.name);
    }
  }, [id]);

  // Responsive scale
  useEffect(() => {
    const update = () => {
      const el = containerRef.current;
      if (!el) return;
      const avail = el.clientWidth - 32;
      const pageWidth = style?.paperSize === 'a4' ? 794 : 816;
      const s = Math.min(1, avail / pageWidth);
      setScale(s > 0 ? s : 0.5);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [style?.paperSize]);

  // Autosave every 2s after change
  useEffect(() => {
    if (!data || !style || !resume) return;
    setSaved(false);
    if (autosaveTimer.current) window.clearTimeout(autosaveTimer.current);
    autosaveTimer.current = window.setTimeout(() => {
      upsert({ ...resume, name, data, style });
      setSaved(true);
    }, 2000);
    return () => { if (autosaveTimer.current) window.clearTimeout(autosaveTimer.current); };
  }, [data, style, name]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 's') { e.preventDefault(); handleSave(); }
      if ((e.metaKey || e.ctrlKey) && e.key === 'z' && !e.shiftKey) { e.preventDefault(); undo(); }
      if ((e.metaKey || e.ctrlKey) && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) { e.preventDefault(); redo(); }
      if ((e.metaKey || e.ctrlKey) && e.key === 'e') { e.preventDefault(); handleExport(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [data, style, history, future]);

  if (!resume || !data || !style) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <MeshBackground />
        <div className="glass rounded-3xl p-10 text-center gradient-border">
          <p className="text-slate-600 dark:text-slate-300">Resume not found.</p>
          <Button className="mt-4" onClick={() => navigate('/dashboard')}>Back to dashboard</Button>
        </div>
      </div>
    );
  }

  const commit = (newData: ResumeData, newStyle: ResumeStyle) => {
    setHistory((h) => [...h.slice(-30), { data, style }]);
    setFuture([]);
    setData(newData);
    setStyle(newStyle);
  };

  const updateData = (patch: Partial<ResumeData>) => commit({ ...data, ...patch }, style);
  const updateStyle = (patch: Partial<ResumeStyle>) => commit(data, { ...style, ...patch });

  const undo = () => {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setFuture((f) => [{ data, style }, ...f]);
    setHistory((h) => h.slice(0, -1));
    setData(prev.data);
    setStyle(prev.style);
  };

  const redo = () => {
    if (future.length === 0) return;
    const next = future[0];
    setHistory((h) => [...h, { data, style }]);
    setFuture((f) => f.slice(1));
    setData(next.data);
    setStyle(next.style);
  };

  const handleSave = () => {
    upsert({ ...resume, name, data, style });
    setSaved(true);
    push('Saved', 'success');
  };

  const handleExport = async () => {
    const node = exportNodeRef.current;
    if (!node) {
      push('Preview not ready', 'error');
      return;
    }
    setExporting(true);
    try {
      await exportElementToPDF(
        node,
        `${name.replace(/\s+/g, '-').toLowerCase() || 'resume'}.pdf`,
        { paperSize: style.paperSize, dark: style.darkResume },
      );
      setConfetti(true);
      setTimeout(() => setConfetti(false), 3500);
      push('PDF downloaded successfully', 'success');
    } catch (e) {
      console.error(e);
      push('Could not export PDF. Please try again.', 'error');
    } finally {
      setExporting(false);
    }
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result as string);
        if (parsed.data) commit(parsed.data, parsed.style || style);
        push('Imported', 'success');
      } catch { push('Invalid file', 'error'); }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const activeSections = style.sectionOrder;
  const inactiveSections = ALL_SECTIONS.filter((s) => !activeSections.includes(s));

  const sectionProps = (key: SectionKey) => {
    const base = { data, setItems: (items: any[]) => updateData({ [key]: items } as any) };
    if (key === 'personal') return { data, onChange: (patch: Partial<ResumeData['personal']>) => updateData({ personal: { ...data.personal, ...patch } }) };
    if (key === 'summary') return { data, onChange: (v: string) => updateData({ personal: { ...data.personal, summary: v } }) };
    return base;
  };

  return (
    <div className="min-h-screen relative">
      <MeshBackground variant="subtle" />

      {/* Top bar */}
      <header className="sticky top-0 z-30 px-4 py-3 no-print">
        <div className="glass rounded-2xl px-3 sm:px-4 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <button onClick={() => navigate('/dashboard')} className="h-9 w-9 rounded-xl glass flex items-center justify-center text-slate-600 dark:text-slate-300 hover:scale-105 transition-transform shrink-0">
              <ArrowLeft size={17} />
            </button>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-transparent text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-accent/40 rounded-lg px-2 py-1 min-w-0 w-40 sm:w-56"
              placeholder="Resume name"
            />
            <span className="text-xs text-slate-400 flex items-center gap-1 shrink-0">
              {saved ? <><Check size={12} className="text-emerald-500" /> Saved</> : <><Loader2 size={12} className="animate-spin text-amber-500" /> Saving…</>}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Tooltip label="Undo (⌘Z)">
              <Button variant="ghost" size="icon" onClick={undo} disabled={history.length === 0}><Undo2 size={16} /></Button>
            </Tooltip>
            <Tooltip label="Redo (⌘⇧Z)">
              <Button variant="ghost" size="icon" onClick={redo} disabled={future.length === 0}><Redo2 size={16} /></Button>
            </Tooltip>
            <div className="w-px h-6 bg-slate-200 dark:bg-white/10 mx-0.5" />
            <input type="file" accept="application/json" onChange={handleImport} className="hidden" id="import-resume" />
            <Tooltip label="Import JSON">
              <Button variant="ghost" size="icon" onClick={() => document.getElementById('import-resume')?.click()}><Upload size={16} /></Button>
            </Tooltip>
            <Tooltip label="Export JSON">
              <Button variant="ghost" size="icon" onClick={() => exportResumeJSON({ ...resume, data, style, name })}><Download size={16} /></Button>
            </Tooltip>
            <Tooltip label="Score & tips">
              <Button variant={showScore ? 'primary' : 'ghost'} size="icon" onClick={() => setShowScore((s) => !s)}><Sparkles size={16} /></Button>
            </Tooltip>
            <Tooltip label="Customize">
              <Button variant={showCustomize ? 'primary' : 'ghost'} size="icon" onClick={() => setShowCustomize((s) => !s)}><Settings size={16} /></Button>
            </Tooltip>
            <Button size="sm" onClick={handleExport} disabled={exporting}>
              {exporting ? <Loader2 size={15} className="animate-spin" /> : <Download size={15} />}
              <span className="hidden sm:inline">{exporting ? 'Exporting…' : 'Export PDF'}</span>
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="flex h-[calc(100vh-64px)]">
        {/* Left: form */}
        <div className="w-full lg:w-[46%] xl:w-[40%] overflow-y-auto px-4 py-4 space-y-3 no-print">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">Content</h2>
            <Button variant="secondary" size="sm" onClick={() => setShowSections(true)}>
              <Plus size={14} /> Add section
            </Button>
          </div>
          {activeSections.map((key) => {
            const Comp = SECTION_COMPONENTS[key];
            if (!Comp) return null;
            return <Comp key={key} {...(sectionProps(key) as any)} />;
          })}
          <div className="h-20" />
        </div>

        {/* Right: preview + panels */}
        <div className="hidden lg:flex flex-1 overflow-hidden">
          <div className="flex-1 overflow-y-auto px-4 py-4" ref={containerRef}>
            <div className="flex justify-center">
              <div style={{ transform: `scale(${scale})`, transformOrigin: 'top center' }}>
                <ResumePreview ref={previewRef} resume={{ ...resume, data, style, name }} scale={1} />
              </div>
            </div>
            <div className="h-20" />
          </div>

          {/* Side panel */}
          <AnimatePresence>
            {(showScore || showCustomize) && (
              <motion.aside
                initial={{ x: 320, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 320, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="w-[320px] shrink-0 overflow-y-auto px-3 py-4 space-y-3 border-l border-slate-200/60 dark:border-white/10 no-print"
              >
                {showCustomize && <CustomizePanel style={style} onChange={updateStyle} />}
                {showScore && <ScorePanel resume={{ ...resume, data, style, name }} />}
              </motion.aside>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Off-screen full-scale export node — always mounted so PDF export
          works identically on every viewport (including mobile, where the
          visible preview is hidden). Positioned off-canvas so it never
          affects layout or shows on screen. */}
      <div
        aria-hidden
        style={{
          position: 'fixed',
          left: '-99999px',
          top: 0,
          width: style.paperSize === 'a4' ? 794 : 816,
          pointerEvents: 'none',
          opacity: 0,
        }}
      >
        <ResumePreview ref={exportNodeRef} resume={{ ...resume, data, style, name }} scale={1} />
      </div>

      {/* Mobile preview toggle */}
      <div className="lg:hidden fixed bottom-4 right-4 z-40 no-print">
        <Button size="lg" onClick={() => navigate('/dashboard')} className="shadow-premium">
          <Eye size={18} /> Preview disabled on mobile
        </Button>
      </div>

      {/* Add section modal */}
      <Modal open={showSections} onClose={() => setShowSections(false)} title="Add a section" size="md">
        <div className="grid grid-cols-2 gap-2">
          {inactiveSections.map((s) => (
            <button
              key={s}
              onClick={() => { updateStyle({ sectionOrder: [...activeSections, s] }); setShowSections(false); }}
              className="flex items-center gap-2.5 px-3.5 py-3 rounded-xl border border-slate-200 dark:border-white/10 hover:border-accent hover:bg-accent/5 transition-colors text-sm text-slate-700 dark:text-slate-200"
            >
              <Plus size={15} className="text-accent" /> {sectionLabel(s)}
            </button>
          ))}
          {inactiveSections.length === 0 && <p className="col-span-2 text-sm text-slate-500 text-center py-4">All sections are already added.</p>}
        </div>
      </Modal>

      {/* Confetti */}
      <AnimatePresence>
        {confetti && (
          <motion.div className="fixed inset-0 pointer-events-none z-[90]" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {Array.from({ length: 60 }).map((_, i) => {
              const colors = ['#6366f1', '#a855f7', '#ec4899', '#f59e0b', '#10b981', '#06b6d4'];
              const left = Math.random() * 100;
              const delay = Math.random() * 0.5;
              const duration = 2 + Math.random() * 1.5;
              const color = colors[i % colors.length];
              const size = 6 + Math.random() * 8;
              return (
                <motion.div
                  key={i}
                  className="absolute top-0 rounded-sm"
                  style={{ left: `${left}%`, width: size, height: size, background: color }}
                  initial={{ y: -20, opacity: 1, rotate: 0 }}
                  animate={{ y: '110vh', opacity: [1, 1, 0], rotate: 720 }}
                  transition={{ duration, delay, ease: 'easeIn' }}
                />
              );
            })}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 glass-strong rounded-3xl px-8 py-6 shadow-premium flex items-center gap-3"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
            >
              <PartyPopper className="text-accent" size={28} />
              <div>
                <div className="font-semibold text-slate-900 dark:text-white">PDF exported!</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Your resume is ready to send.</div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
