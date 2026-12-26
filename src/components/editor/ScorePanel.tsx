import { motion } from 'framer-motion';
import { CheckCircle2, Circle, Lightbulb, Search, SpellCheck, TrendingUp } from 'lucide-react';
import { calcCompletion, calcATSScore, keywordSuggestions, resumeTips, spellCheckIssues, sectionLabel } from '../../lib/resumeScore';
import { useCountUp } from '../../lib/useCountUp';
import type { Resume, SectionKey } from '../../types';

function ScoreRing({ score, label, color }: { score: number; label: string; color: string }) {
  const animated = useCountUp(score, 1000, true);
  const r = 34;
  const circ = 2 * Math.PI * r;
  const offset = circ - (animated / 100) * circ;
  return (
    <div className="flex flex-col items-center">
      <div className="relative h-20 w-20">
        <svg className="h-20 w-20 -rotate-90" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r={r} fill="none" stroke="currentColor" strokeWidth="6" className="text-slate-200 dark:text-white/10" />
          <motion.circle
            cx="40" cy="40" r={r} fill="none" stroke={color} strokeWidth="6" strokeLinecap="round"
            strokeDasharray={circ}
            initial={{ strokeDashoffset: circ }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center text-lg font-bold text-slate-900 dark:text-white tabular-nums">
          {animated}
        </div>
      </div>
      <span className="text-xs text-slate-500 dark:text-slate-400 mt-1">{label}</span>
    </div>
  );
}

export function ScorePanel({ resume }: { resume: Resume }) {
  const { percent, checklist } = calcCompletion(resume.data);
  const ats = calcATSScore(resume.data);
  const keywords = keywordSuggestions(resume.data);
  const tips = resumeTips(resume.data);
  const issues = spellCheckIssues(resume.data);

  const checklistItems = [
    { key: 'fullName', label: 'Full name' },
    { key: 'jobTitle', label: 'Job title' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'summary', label: 'Summary (40+ chars)' },
    { key: 'experience', label: 'At least one job' },
    { key: 'education', label: 'Education' },
    { key: 'skills', label: '3+ skills' },
    { key: 'projects', label: 'A project' },
  ];

  return (
    <div className="space-y-3">
      <div className="glass rounded-2xl p-4 gradient-border">
        <div className="flex justify-around mb-3">
          <ScoreRing score={percent} label="Completion" color="#6366f1" />
          <ScoreRing score={ats} label="ATS Score" color="#10b981" />
        </div>
      </div>

      <div className="glass rounded-2xl p-4 gradient-border">
        <h4 className="flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100 mb-3">
          <CheckCircle2 size={15} className="text-accent" /> Checklist
        </h4>
        <div className="space-y-1.5">
          {checklistItems.map((c) => (
            <div key={c.key} className="flex items-center gap-2 text-xs">
              {(checklist as any)[c.key] ? (
                <CheckCircle2 size={14} className="text-emerald-500 shrink-0" />
              ) : (
                <Circle size={14} className="text-slate-300 dark:text-slate-600 shrink-0" />
              )}
              <span className={c.key in checklist && (checklist as any)[c.key] ? 'text-slate-700 dark:text-slate-200' : 'text-slate-400 dark:text-slate-500'}>
                {c.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {tips.length > 0 && (
        <div className="glass rounded-2xl p-4 gradient-border">
          <h4 className="flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100 mb-2">
            <Lightbulb size={15} className="text-amber-500" /> Tips
          </h4>
          <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
            {tips.map((t, i) => <li key={i} className="flex gap-1.5"><span className="text-amber-500">•</span> {t}</li>)}
          </ul>
        </div>
      )}

      {keywords.length > 0 && (
        <div className="glass rounded-2xl p-4 gradient-border">
          <h4 className="flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100 mb-2">
            <Search size={15} className="text-accent" /> Suggested keywords
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {keywords.map((k) => (
              <span key={k} className="px-2 py-0.5 rounded-md text-xs bg-accent/15 text-accent capitalize">{k}</span>
            ))}
          </div>
        </div>
      )}

      {issues.length > 0 && (
        <div className="glass rounded-2xl p-4 gradient-border">
          <h4 className="flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100 mb-2">
            <SpellCheck size={15} className="text-rose-500" /> Spelling
          </h4>
          <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
            {issues.map((i, idx) => (
              <li key={idx}><span className="line-through text-rose-500">{i.word}</span> → <span className="text-emerald-600 font-medium">{i.suggestion}</span> <span className="text-slate-400">({i.field})</span></li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
