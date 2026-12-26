import { HexColorPicker } from 'react-colorful';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, Type, Ruler, Layout, Check } from 'lucide-react';
import { clsx } from 'clsx';
import { FONT_OPTIONS, TEMPLATE_LIST, type ResumeStyle, type TemplateId } from '../../types';
import { Tooltip } from '../ui/Tooltip';

interface Props {
  style: ResumeStyle;
  onChange: (patch: Partial<ResumeStyle>) => void;
}

const PRESET_COLORS = ['#6366f1', '#8b5cf6', '#a855f7', '#ec4899', '#f43f5e', '#f59e0b', '#10b981', '#06b6d4', '#3b82f6', '#0ea5e9', '#64748b', '#0f172a'];

function Tab({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        'flex-1 flex flex-col items-center gap-1 py-2.5 rounded-xl text-xs font-medium transition-colors',
        active ? 'bg-accent/15 text-accent' : 'text-slate-500 dark:text-slate-400 hover:bg-black/5 dark:hover:bg-white/10',
      )}
    >
      {icon}
      {label}
    </button>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-medium text-slate-600 dark:text-slate-300">{label}</label>
      {children}
    </div>
  );
}

export function CustomizePanel({ style, onChange }: Props) {
  const [tab, setTab] = useState<'template' | 'color' | 'typography' | 'layout'>('template');

  return (
    <div className="glass rounded-2xl p-3 gradient-border">
      <div className="flex gap-1 p-1 rounded-xl bg-black/5 dark:bg-white/5 mb-3">
        <Tab active={tab === 'template'} onClick={() => setTab('template')} icon={<Layout size={15} />} label="Template" />
        <Tab active={tab === 'color'} onClick={() => setTab('color')} icon={<Palette size={15} />} label="Color" />
        <Tab active={tab === 'typography'} onClick={() => setTab('typography')} icon={<Type size={15} />} label="Type" />
        <Tab active={tab === 'layout'} onClick={() => setTab('layout')} icon={<Ruler size={15} />} label="Layout" />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, x: 8 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -8 }}
          transition={{ duration: 0.18 }}
          className="space-y-3"
        >
          {tab === 'template' && (
            <div className="grid grid-cols-2 gap-2 max-h-[300px] overflow-y-auto pr-1">
              {TEMPLATE_LIST.map((t) => (
                <button
                  key={t.id}
                  onClick={() => onChange({ template: t.id as TemplateId })}
                  className={clsx(
                    'relative rounded-xl p-2.5 text-left transition-all border',
                    style.template === t.id ? 'border-accent bg-accent/10' : 'border-slate-200 dark:border-white/10 hover:border-accent/40',
                  )}
                >
                  {style.template === t.id && (
                    <span className="absolute top-1.5 right-1.5 h-4 w-4 rounded-full bg-accent text-white flex items-center justify-center">
                      <Check size={10} />
                    </span>
                  )}
                  <div className="text-xs font-semibold text-slate-800 dark:text-slate-100">{t.name}</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 leading-tight">{t.desc}</div>
                </button>
              ))}
            </div>
          )}

          {tab === 'color' && (
            <div className="space-y-3">
              <Row label="Accent Color">
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {PRESET_COLORS.map((c) => (
                    <Tooltip key={c} label={c}>
                      <button
                        onClick={() => onChange({ accentColor: c })}
                        className={clsx('h-7 w-7 rounded-lg transition-transform hover:scale-110', style.accentColor === c && 'ring-2 ring-offset-2 ring-slate-400 dark:ring-offset-slate-800')}
                        style={{ background: c }}
                      />
                    </Tooltip>
                  ))}
                </div>
                <HexColorPicker color={style.accentColor} onChange={(c) => onChange({ accentColor: c })} style={{ width: '100%', height: 120 }} />
              </Row>
              <Row label="Text Color">
                <div className="flex gap-2">
                  <input type="color" value={style.primaryColor} onChange={(e) => onChange({ primaryColor: e.target.value })} className="h-10 w-14 rounded-lg cursor-pointer" />
                  <input
                    type="text"
                    value={style.primaryColor}
                    onChange={(e) => onChange({ primaryColor: e.target.value })}
                    className="flex-1 h-10 rounded-xl bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-white/10 px-3 text-sm"
                  />
                </div>
              </Row>
              <label className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-300 cursor-pointer">
                Dark Resume
                <button
                  onClick={() => onChange({ darkResume: !style.darkResume })}
                  className={clsx('relative h-6 w-11 rounded-full transition-colors', style.darkResume ? 'bg-accent' : 'bg-slate-300 dark:bg-white/15')}
                >
                  <motion.span layout className="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow" style={{ left: style.darkResume ? 22 : 2 }} />
                </button>
              </label>
            </div>
          )}

          {tab === 'typography' && (
            <div className="space-y-3">
              <Row label="Font Family">
                <select value={style.fontFamily} onChange={(e) => onChange({ fontFamily: e.target.value })} className="w-full h-10 rounded-xl bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-white/10 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/60">
                  {FONT_OPTIONS.map((f) => <option key={f} value={f}>{f}</option>)}
                </select>
              </Row>
              <Row label={`Font Size — ${style.fontSize}px`}>
                <input type="range" min={11} max={18} value={style.fontSize} onChange={(e) => onChange({ fontSize: +e.target.value })} className="w-full accent-accent" />
              </Row>
              <Row label={`Line Height — ${style.lineHeight.toFixed(1)}`}>
                <input type="range" min={1.2} max={2} step={0.1} value={style.lineHeight} onChange={(e) => onChange({ lineHeight: +e.target.value })} className="w-full accent-accent" />
              </Row>
            </div>
          )}

          {tab === 'layout' && (
            <div className="space-y-3">
              <Row label={`Page Margins — ${style.pageMargins}px`}>
                <input type="range" min={20} max={64} value={style.pageMargins} onChange={(e) => onChange({ pageMargins: +e.target.value })} className="w-full accent-accent" />
              </Row>
              <Row label={`Border Radius — ${style.borderRadius}px`}>
                <input type="range" min={0} max={20} value={style.borderRadius} onChange={(e) => onChange({ borderRadius: +e.target.value })} className="w-full accent-accent" />
              </Row>
              <Row label="Paper Size">
                <div className="flex gap-2">
                  {(['a4', 'letter'] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => onChange({ paperSize: s })}
                      className={clsx('flex-1 h-10 rounded-xl text-sm font-medium uppercase transition-colors border', style.paperSize === s ? 'border-accent bg-accent/10 text-accent' : 'border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300')}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </Row>
              <Row label="Photo Shape">
                <div className="flex gap-2">
                  {(['circle', 'rounded', 'square'] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => onChange({ photoShape: s })}
                      className={clsx('flex-1 h-10 rounded-xl text-sm font-medium capitalize transition-colors border', style.photoShape === s ? 'border-accent bg-accent/10 text-accent' : 'border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300')}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </Row>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
