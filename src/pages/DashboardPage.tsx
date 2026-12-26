import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, Copy, Download, FileText, FilePlus2, MoreHorizontal, Search,
  Star, Trash2, Upload, Clock, TrendingUp, Award, Sparkles, X, CheckCircle2,
} from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { Badge } from '../components/ui/Badge';
import { MeshBackground } from '../components/MeshBackground';
import { ThemeToggle } from '../components/ThemeToggle';
import { useResumesStore } from '../store/useResumesStore';
import { useToast } from '../store/ToastProvider';
import { calcCompletion, exportResumeJSON } from '../lib/resumeScore';
import { useCountUp } from '../lib/useCountUp';
import { Footer } from '../components/Footer';
import type { Resume } from '../types';

type SortKey = 'updated' | 'created' | 'name' | 'completion';

function StatCard({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: number; color: string }) {
  const animated = useCountUp(value, 1000, true);
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="glass rounded-3xl p-5 gradient-border relative overflow-hidden"
    >
      <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full blur-2xl opacity-40" style={{ background: color }} />
      <div className="relative flex items-center gap-3">
        <div className="h-11 w-11 rounded-2xl flex items-center justify-center text-white" style={{ background: color }}>
          {icon}
        </div>
        <div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white tabular-nums">{animated}</div>
          <div className="text-xs text-slate-500 dark:text-slate-400">{label}</div>
        </div>
      </div>
    </motion.div>
  );
}

function highlight(text: string, query: string) {
  if (!query) return text;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="bg-accent/30 text-inherit rounded px-0.5">{text.slice(idx, idx + query.length)}</mark>
      {text.slice(idx + query.length)}
    </>
  );
}

function ResumeCard({ resume, onDelete, onDuplicate, onToggleFav, query }: {
  resume: Resume;
  onDelete: () => void;
  onDuplicate: () => void;
  onToggleFav: () => void;
  query: string;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { percent } = calcCompletion(resume.data);
  const navigate = useNavigate();
  const initials = (resume.data.personal.fullName || resume.name).slice(0, 2).toUpperCase();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -6 }}
      className="glass rounded-3xl p-5 gradient-border group relative"
    >
      <div className="flex items-start justify-between mb-4">
        <Link to={`/editor/${resume.id}`} className="flex-1 min-w-0">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-accent to-accent-2 flex items-center justify-center text-white font-semibold shrink-0">
              {initials}
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold text-slate-900 dark:text-white truncate">{highlight(resume.name, query)}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {resume.data.personal.fullName ? highlight(resume.data.personal.fullName, query) : 'No name yet'}
              </p>
            </div>
          </div>
        </Link>
        <div className="relative">
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="h-8 w-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-black/5 dark:hover:bg-white/10"
            aria-label="More"
          >
            <MoreHorizontal size={18} />
          </button>
          <AnimatePresence>
            {menuOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-1 w-44 glass-strong rounded-2xl shadow-premium p-1.5 z-20"
                >
                  <button onClick={() => { onToggleFav(); setMenuOpen(false); }} className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm hover:bg-black/5 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200">
                    <Star size={15} /> {resume.favorite ? 'Unfavorite' : 'Favorite'}
                  </button>
                  <button onClick={() => { onDuplicate(); setMenuOpen(false); }} className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm hover:bg-black/5 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200">
                    <Copy size={15} /> Duplicate
                  </button>
                  <button onClick={() => { exportResumeJSON(resume); setMenuOpen(false); }} className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm hover:bg-black/5 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200">
                    <Download size={15} /> Export JSON
                  </button>
                  <button onClick={() => { onDelete(); setMenuOpen(false); }} className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10">
                    <Trash2 size={15} /> Delete
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>

      <Link to={`/editor/${resume.id}`}>
        <div className="rounded-2xl bg-white dark:bg-slate-800/60 p-4 mb-4 h-36 overflow-hidden relative cursor-pointer">
          <div className="space-y-1.5">
            <div className="flex gap-2 mb-2">
              <div className="h-7 w-7 rounded-full bg-gradient-to-br from-accent to-accent-2" />
              <div className="space-y-1 pt-0.5">
                <div className="h-2 w-16 rounded bg-slate-300 dark:bg-slate-600" />
                <div className="h-1.5 w-10 rounded bg-accent/60" />
              </div>
            </div>
            {[0.9, 0.6, 0.75, 0.5].map((w, j) => (
              <div key={j} className="h-1.5 rounded bg-slate-200 dark:bg-slate-700" style={{ width: `${w * 100}%` }} />
            ))}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </Link>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Badge tone={percent === 100 ? 'success' : 'accent'}>
            <CheckCircle2 size={11} /> {percent}% complete
          </Badge>
          {resume.favorite && <Star size={14} className="fill-amber-400 text-amber-400" />}
        </div>
        <span className="text-xs text-slate-400 flex items-center gap-1">
          <Clock size={11} /> {new Date(resume.updatedAt).toLocaleDateString()}
        </span>
      </div>
    </motion.div>
  );
}

export function DashboardPage() {
  const { resumes, remove, duplicate, toggleFavorite, create, importJSON } = useResumesStore();
  const { push } = useToast();
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortKey>('updated');
  const [filter, setFilter] = useState<'all' | 'favorite'>('all');
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState('');
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const filtered = useMemo(() => {
    let list = resumes;
    if (filter === 'favorite') list = list.filter((r) => r.favorite);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((r) => r.name.toLowerCase().includes(q) || r.data.personal.fullName.toLowerCase().includes(q));
    }
    list = [...list].sort((a, b) => {
      if (sort === 'updated') return b.updatedAt - a.updatedAt;
      if (sort === 'created') return b.createdAt - a.createdAt;
      if (sort === 'name') return a.name.localeCompare(b.name);
      return calcCompletion(b.data).percent - calcCompletion(a.data).percent;
    });
    return list;
  }, [resumes, query, sort, filter]);

  const totalCompletion = resumes.length
    ? Math.round(resumes.reduce((acc, r) => acc + calcCompletion(r.data).percent, 0) / resumes.length)
    : 0;

  const handleCreate = () => {
    const r = create(newName.trim() || 'Untitled Resume');
    setShowCreate(false);
    setNewName('');
    push('Resume created', 'success');
    navigate(`/editor/${r.id}`);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        importJSON(reader.result as string);
        push('Resume imported', 'success');
      } catch {
        push('Invalid JSON file', 'error');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="min-h-screen relative">
      <MeshBackground variant="subtle" />

      {/* Top bar */}
      <header className="sticky top-0 z-30 px-4 sm:px-8 py-3">
        <div className="max-w-7xl mx-auto glass rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link to="/" className="h-9 w-9 rounded-xl glass flex items-center justify-center text-slate-600 dark:text-slate-300 hover:scale-105 transition-transform">
              <ArrowLeft size={18} />
            </Link>
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-accent to-accent-2 flex items-center justify-center text-white">
                <FileText size={18} />
              </div>
              <span className="font-display font-bold text-lg text-slate-900 dark:text-white hidden sm:block">Resumé</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <input ref={fileRef} type="file" accept="application/json" onChange={handleImport} className="hidden" />
            <Button variant="secondary" size="sm" onClick={() => fileRef.current?.click()} className="hidden sm:inline-flex">
              <Upload size={15} /> Import
            </Button>
            <Button size="sm" onClick={() => setShowCreate(true)}>
              <FilePlus2 size={15} /> New Resume
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          <StatCard icon={<FileText size={20} />} label="Total Resumes" value={resumes.length} color="linear-gradient(135deg,#6366f1,#a855f7)" />
          <StatCard icon={<Star size={20} />} label="Favorites" value={resumes.filter((r) => r.favorite).length} color="linear-gradient(135deg,#f59e0b,#f97316)" />
          <StatCard icon={<TrendingUp size={20} />} label="Avg Completion" value={totalCompletion} color="linear-gradient(135deg,#10b981,#06b6d4)" />
          <StatCard icon={<Award size={20} />} label="This Month" value={resumes.filter((r) => Date.now() - r.createdAt < 30 * 864e5).length} color="linear-gradient(135deg,#ec4899,#8b5cf6)" />
        </motion.div>

        {/* Quick actions + search */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="flex-1">
            <Input
              placeholder="Search resumes by name or owner..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              icon={<Search size={16} />}
            />
          </div>
          <div className="flex gap-2">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as any)}
              className="h-11 rounded-xl glass px-3 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-accent/60"
            >
              <option value="all">All</option>
              <option value="favorite">Favorites</option>
            </select>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as any)}
              className="h-11 rounded-xl glass px-3 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-accent/60"
            >
              <option value="updated">Last updated</option>
              <option value="created">Newest</option>
              <option value="name">Name</option>
              <option value="completion">Completion</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass rounded-3xl p-16 text-center gradient-border"
          >
            <div className="h-16 w-16 rounded-3xl bg-gradient-to-br from-accent/20 to-accent-2/20 flex items-center justify-center text-accent mx-auto mb-4">
              <Sparkles size={28} />
            </div>
            <h3 className="font-semibold text-lg text-slate-900 dark:text-white">No resumes found</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 mb-5">Create your first resume to get started.</p>
            <Button onClick={() => setShowCreate(true)}><FilePlus2 size={16} /> New Resume</Button>
          </motion.div>
        ) : (
          <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence mode="popLayout">
              {filtered.map((r) => (
                <ResumeCard
                  key={r.id}
                  resume={r}
                  query={query}
                  onDelete={() => setConfirmDelete(r.id)}
                  onDuplicate={() => { duplicate(r.id); push('Resume duplicated', 'success'); }}
                  onToggleFav={() => toggleFavorite(r.id)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </main>

      <Footer />

      {/* Create modal */}
      <Modal open={showCreate} onClose={() => setShowCreate(false)} title="New Resume" size="sm">
        <Input
          label="Resume name"
          placeholder="e.g. Software Engineer Resume"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          autoFocus
          onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
        />
        <div className="flex gap-2 mt-5">
          <Button variant="secondary" className="flex-1" onClick={() => setShowCreate(false)}>Cancel</Button>
          <Button className="flex-1" onClick={handleCreate}>Create</Button>
        </div>
      </Modal>

      {/* Delete confirm */}
      <Modal open={!!confirmDelete} onClose={() => setConfirmDelete(null)} title="Delete resume?" size="sm">
        <p className="text-sm text-slate-600 dark:text-slate-300">This action can't be undone. The resume will be permanently removed.</p>
        <div className="flex gap-2 mt-5">
          <Button variant="secondary" className="flex-1" onClick={() => setConfirmDelete(null)}>Cancel</Button>
          <Button variant="danger" className="flex-1" onClick={() => { if (confirmDelete) { remove(confirmDelete); push('Resume deleted', 'success'); } setConfirmDelete(null); }}>
            <Trash2 size={15} /> Delete
          </Button>
        </div>
      </Modal>
    </div>
  );
}
