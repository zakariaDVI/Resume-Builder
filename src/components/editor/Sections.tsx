import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown, GripVertical, Plus, Trash2, Copy, User, FileText, Briefcase,
  GraduationCap, Wrench, FolderGit2, Award, Languages as LangIcon, Trophy,
  Heart, Link2, Type, Sparkles, Mail, Phone, MapPin, Globe, Camera,
} from 'lucide-react';
import { Input, Textarea } from '../ui/Input';
import { Button } from '../ui/Button';
import { Tooltip } from '../ui/Tooltip';
import type {
  ResumeData, ResumeStyle, SectionKey, ExperienceItem, EducationItem,
  SkillItem, ProjectItem, CertificateItem, LanguageItem, AwardItem,
  VolunteerItem, ReferenceItem, InterestItem, SocialLink, CustomSectionItem,
} from '../../types';

interface SectionProps {
  title: string;
  icon: React.ReactNode;
  defaultOpen?: boolean;
  onRemove?: () => void;
  children: React.ReactNode;
  count?: number;
}

export function Section({ title, icon, defaultOpen = false, onRemove, children, count }: SectionProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="glass rounded-2xl overflow-hidden gradient-border">
      <div className="flex items-center">
        <button
          onClick={() => setOpen((o) => !o)}
          className="flex-1 flex items-center gap-3 px-4 py-3.5 text-left"
        >
          <span className="text-accent">{icon}</span>
          <span className="font-medium text-slate-800 dark:text-slate-100 flex-1">{title}</span>
          {count !== undefined && count > 0 && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-accent/15 text-accent">{count}</span>
          )}
          <motion.span animate={{ rotate: open ? 180 : 0 }} className="text-slate-400">
            <ChevronDown size={18} />
          </motion.span>
        </button>
        {onRemove && (
          <Tooltip label="Remove section">
            <button onClick={onRemove} className="h-9 w-9 mr-1 rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10">
              <Trash2 size={15} />
            </button>
          </Tooltip>
        )}
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="px-4 pb-4 pt-1 space-y-3">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ItemCard({ children, onDuplicate, onDelete }: { children: React.ReactNode; onDuplicate?: () => void; onDelete: () => void }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="rounded-2xl border border-slate-200 dark:border-white/10 p-3.5 space-y-3 bg-white/50 dark:bg-white/5"
    >
      <div className="flex items-center justify-between">
        <GripVertical size={16} className="text-slate-300 cursor-grab" />
        <div className="flex items-center gap-1">
          {onDuplicate && (
            <button onClick={onDuplicate} className="h-7 w-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-accent hover:bg-black/5 dark:hover:bg-white/10">
              <Copy size={14} />
            </button>
          )}
          <button onClick={onDelete} className="h-7 w-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10">
            <Trash2 size={14} />
          </button>
        </div>
      </div>
      {children}
    </motion.div>
  );
}

function AddButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      className="w-full mt-1 h-10 rounded-xl border border-dashed border-slate-300 dark:border-white/15 text-sm text-slate-500 dark:text-slate-400 hover:border-accent hover:text-accent transition-colors flex items-center justify-center gap-1.5"
    >
      <Plus size={15} /> {label}
    </button>
  );
}

const uid = () => crypto.randomUUID();

// ---------- Personal ----------
export function PersonalSection({ data, onChange }: { data: ResumeData; onChange: (d: Partial<ResumeData['personal']>) => void }) {
  const onPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onChange({ photo: reader.result as string });
    reader.readAsDataURL(file);
  };
  return (
    <Section title="Personal Information" icon={<User size={18} />} defaultOpen>
      <div className="flex items-center gap-4 mb-2">
        <div className="relative">
          {data.personal.photo ? (
            <img src={data.personal.photo} alt="" className="h-16 w-16 rounded-2xl object-cover" />
          ) : (
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-accent/20 to-accent-2/20 flex items-center justify-center text-accent">
              <Camera size={20} />
            </div>
          )}
          <label className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full bg-accent text-white flex items-center justify-center cursor-pointer shadow-glow">
            <Camera size={13} />
            <input type="file" accept="image/*" className="hidden" onChange={onPhoto} />
          </label>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">Upload a profile photo. Used in templates that support it.</p>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        <Input label="Full Name" value={data.personal.fullName} onChange={(e) => onChange({ fullName: e.target.value })} placeholder="Alex Morgan" />
        <Input label="Job Title" value={data.personal.jobTitle} onChange={(e) => onChange({ jobTitle: e.target.value })} placeholder="Senior Product Designer" />
        <Input label="Email" icon={<Mail size={15} />} value={data.personal.email} onChange={(e) => onChange({ email: e.target.value })} placeholder="alex@example.com" />
        <Input label="Phone" icon={<Phone size={15} />} value={data.personal.phone} onChange={(e) => onChange({ phone: e.target.value })} placeholder="+1 415 555 0182" />
        <Input label="Location" icon={<MapPin size={15} />} value={data.personal.location} onChange={(e) => onChange({ location: e.target.value })} placeholder="San Francisco, CA" />
        <Input label="Website" icon={<Globe size={15} />} value={data.personal.website} onChange={(e) => onChange({ website: e.target.value })} placeholder="yoursite.com" />
      </div>
    </Section>
  );
}

// ---------- Summary ----------
export function SummarySection({ data, onChange }: { data: ResumeData; onChange: (v: string) => void }) {
  return (
    <Section title="Summary" icon={<FileText size={18} />}>
      <Textarea
        label="Professional Summary"
        value={data.personal.summary}
        onChange={(e) => onChange(e.target.value)}
        placeholder="A short paragraph about your experience and strengths..."
        hint={`${data.personal.summary.length} characters`}
      />
    </Section>
  );
}

// ---------- Experience ----------
export function ExperienceSection({ data, setItems }: { data: ResumeData; setItems: (items: ExperienceItem[]) => void }) {
  const update = (id: string, patch: Partial<ExperienceItem>) => setItems(data.experience.map((x) => x.id === id ? { ...x, ...patch } : x));
  const add = () => setItems([...data.experience, { id: uid(), company: '', position: '', location: '', startDate: '', endDate: '', current: false, description: '' }]);
  const dup = (id: string) => { const it = data.experience.find((x) => x.id === id); if (it) setItems([...data.experience, { ...it, id: uid() }]); };
  const del = (id: string) => setItems(data.experience.filter((x) => x.id !== id));

  return (
    <Section title="Experience" icon={<Briefcase size={18} />} count={data.experience.length}>
      <div className="space-y-2.5">
        {data.experience.map((e) => (
          <ItemCard key={e.id} onDuplicate={() => dup(e.id)} onDelete={() => del(e.id)}>
            <div className="grid sm:grid-cols-2 gap-2.5">
              <Input label="Position" value={e.position} onChange={(ev) => update(e.id, { position: ev.target.value })} />
              <Input label="Company" value={e.company} onChange={(ev) => update(e.id, { company: ev.target.value })} />
              <Input label="Start Date" type="month" value={e.startDate} onChange={(ev) => update(e.id, { startDate: ev.target.value })} />
              <Input label="End Date" type="month" value={e.endDate} disabled={e.current} onChange={(ev) => update(e.id, { endDate: ev.target.value })} />
            </div>
            <label className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
              <input type="checkbox" checked={e.current} onChange={(ev) => update(e.id, { current: ev.target.checked })} className="accent-accent" />
              I currently work here
            </label>
            <Textarea label="Description" value={e.description} onChange={(ev) => update(e.id, { description: ev.target.value })} placeholder="What you did, achievements, metrics..." />
          </ItemCard>
        ))}
      </div>
      <AddButton onClick={add} label="Add experience" />
    </Section>
  );
}

// ---------- Education ----------
export function EducationSection({ data, setItems }: { data: ResumeData; setItems: (i: EducationItem[]) => void }) {
  const update = (id: string, patch: Partial<EducationItem>) => setItems(data.education.map((x) => x.id === id ? { ...x, ...patch } : x));
  const add = () => setItems([...data.education, { id: uid(), institution: '', degree: '', field: '', startDate: '', endDate: '', grade: '', description: '' }]);
  const del = (id: string) => setItems(data.education.filter((x) => x.id !== id));
  return (
    <Section title="Education" icon={<GraduationCap size={18} />} count={data.education.length}>
      <div className="space-y-2.5">
        {data.education.map((e) => (
          <ItemCard key={e.id} onDelete={() => del(e.id)}>
            <div className="grid sm:grid-cols-2 gap-2.5">
              <Input label="Institution" value={e.institution} onChange={(ev) => update(e.id, { institution: ev.target.value })} />
              <Input label="Degree" value={e.degree} onChange={(ev) => update(e.id, { degree: ev.target.value })} />
              <Input label="Field" value={e.field} onChange={(ev) => update(e.id, { field: ev.target.value })} />
              <Input label="Grade" value={e.grade} onChange={(ev) => update(e.id, { grade: ev.target.value })} />
              <Input label="Start" value={e.startDate} onChange={(ev) => update(e.id, { startDate: ev.target.value })} />
              <Input label="End" value={e.endDate} onChange={(ev) => update(e.id, { endDate: ev.target.value })} />
            </div>
            <Textarea label="Description" value={e.description} onChange={(ev) => update(e.id, { description: ev.target.value })} />
          </ItemCard>
        ))}
      </div>
      <AddButton onClick={add} label="Add education" />
    </Section>
  );
}

// ---------- Skills ----------
export function SkillsSection({ data, setItems }: { data: ResumeData; setItems: (i: SkillItem[]) => void }) {
  const [name, setName] = useState('');
  const [cat, setCat] = useState('');
  const add = () => {
    if (!name.trim()) return;
    setItems([...data.skills, { id: uid(), name: name.trim(), level: 3, category: cat.trim() || 'General' }]);
    setName(''); setCat('');
  };
  const del = (id: string) => setItems(data.skills.filter((x) => x.id !== id));
  const categories = Array.from(new Set(data.skills.map((s) => s.category)));

  return (
    <Section title="Skills" icon={<Wrench size={18} />} count={data.skills.length}>
      <div className="flex gap-2">
        <Input placeholder="Skill" value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && add()} />
        <Input placeholder="Category" value={cat} onChange={(e) => setCat(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && add()} className="max-w-[140px]" />
        <Button size="md" onClick={add} className="shrink-0"><Plus size={16} /></Button>
      </div>
      <div className="space-y-3 mt-2">
        {categories.map((c) => (
          <div key={c}>
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">{c}</div>
            <div className="flex flex-wrap gap-1.5">
              <AnimatePresence>
                {data.skills.filter((s) => s.category === c).map((s) => (
                  <motion.span
                    key={s.id}
                    layout
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.7 }}
                    className="group inline-flex items-center gap-1.5 pl-2.5 pr-1.5 py-1 rounded-lg text-xs font-medium bg-accent/15 text-accent"
                  >
                    {s.name}
                    <button onClick={() => del(s.id)} className="h-4 w-4 rounded flex items-center justify-center hover:bg-accent/30">
                      <span className="text-[14px] leading-none">×</span>
                    </button>
                  </motion.span>
                ))}
              </AnimatePresence>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ---------- Projects ----------
export function ProjectsSection({ data, setItems }: { data: ResumeData; setItems: (i: ProjectItem[]) => void }) {
  const update = (id: string, patch: Partial<ProjectItem>) => setItems(data.projects.map((x) => x.id === id ? { ...x, ...patch } : x));
  const add = () => setItems([...data.projects, { id: uid(), name: '', description: '', link: '', technologies: '' }]);
  const del = (id: string) => setItems(data.projects.filter((x) => x.id !== id));
  return (
    <Section title="Projects" icon={<FolderGit2 size={18} />} count={data.projects.length}>
      <div className="space-y-2.5">
        {data.projects.map((p) => (
          <ItemCard key={p.id} onDelete={() => del(p.id)}>
            <div className="grid sm:grid-cols-2 gap-2.5">
              <Input label="Name" value={p.name} onChange={(e) => update(p.id, { name: e.target.value })} />
              <Input label="Link" value={p.link} onChange={(e) => update(p.id, { link: e.target.value })} />
            </div>
            <Input label="Technologies" value={p.technologies} onChange={(e) => update(p.id, { technologies: e.target.value })} />
            <Textarea label="Description" value={p.description} onChange={(e) => update(p.id, { description: e.target.value })} />
          </ItemCard>
        ))}
      </div>
      <AddButton onClick={add} label="Add project" />
    </Section>
  );
}

// ---------- Certificates ----------
export function CertificatesSection({ data, setItems }: { data: ResumeData; setItems: (i: CertificateItem[]) => void }) {
  const update = (id: string, patch: Partial<CertificateItem>) => setItems(data.certificates.map((x) => x.id === id ? { ...x, ...patch } : x));
  const add = () => setItems([...data.certificates, { id: uid(), name: '', issuer: '', date: '', link: '' }]);
  const del = (id: string) => setItems(data.certificates.filter((x) => x.id !== id));
  return (
    <Section title="Certificates" icon={<Award size={18} />} count={data.certificates.length}>
      <div className="space-y-2.5">
        {data.certificates.map((c) => (
          <ItemCard key={c.id} onDelete={() => del(c.id)}>
            <div className="grid sm:grid-cols-2 gap-2.5">
              <Input label="Name" value={c.name} onChange={(e) => update(c.id, { name: e.target.value })} />
              <Input label="Issuer" value={c.issuer} onChange={(e) => update(c.id, { issuer: e.target.value })} />
              <Input label="Date" type="month" value={c.date} onChange={(e) => update(c.id, { date: e.target.value })} />
              <Input label="Link" value={c.link} onChange={(e) => update(c.id, { link: e.target.value })} />
            </div>
          </ItemCard>
        ))}
      </div>
      <AddButton onClick={add} label="Add certificate" />
    </Section>
  );
}

// ---------- Languages ----------
export function LanguagesSection({ data, setItems }: { data: ResumeData; setItems: (i: LanguageItem[]) => void }) {
  const update = (id: string, patch: Partial<LanguageItem>) => setItems(data.languages.map((x) => x.id === id ? { ...x, ...patch } : x));
  const add = () => setItems([...data.languages, { id: uid(), name: '', proficiency: 'Fluent' }]);
  const del = (id: string) => setItems(data.languages.filter((x) => x.id !== id));
  return (
    <Section title="Languages" icon={<LangIcon size={18} />} count={data.languages.length}>
      <div className="space-y-2.5">
        {data.languages.map((l) => (
          <ItemCard key={l.id} onDelete={() => del(l.id)}>
            <div className="grid grid-cols-2 gap-2.5">
              <Input label="Language" value={l.name} onChange={(e) => update(l.id, { name: e.target.value })} />
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300">Proficiency</label>
                <select value={l.proficiency} onChange={(e) => update(l.id, { proficiency: e.target.value as any })} className="w-full h-11 rounded-xl bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-white/10 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/60">
                  {['Beginner','Intermediate','Fluent','Native','Bilingual'].map((p) => <option key={p}>{p}</option>)}
                </select>
              </div>
            </div>
          </ItemCard>
        ))}
      </div>
      <AddButton onClick={add} label="Add language" />
    </Section>
  );
}

// ---------- Awards ----------
export function AwardsSection({ data, setItems }: { data: ResumeData; setItems: (i: AwardItem[]) => void }) {
  const update = (id: string, patch: Partial<AwardItem>) => setItems(data.awards.map((x) => x.id === id ? { ...x, ...patch } : x));
  const add = () => setItems([...data.awards, { id: uid(), title: '', issuer: '', date: '', description: '' }]);
  const del = (id: string) => setItems(data.awards.filter((x) => x.id !== id));
  return (
    <Section title="Awards" icon={<Trophy size={18} />} count={data.awards.length}>
      <div className="space-y-2.5">
        {data.awards.map((a) => (
          <ItemCard key={a.id} onDelete={() => del(a.id)}>
            <div className="grid sm:grid-cols-2 gap-2.5">
              <Input label="Title" value={a.title} onChange={(e) => update(a.id, { title: e.target.value })} />
              <Input label="Issuer" value={a.issuer} onChange={(e) => update(a.id, { issuer: e.target.value })} />
              <Input label="Date" type="month" value={a.date} onChange={(e) => update(a.id, { date: e.target.value })} />
            </div>
            <Textarea label="Description" value={a.description} onChange={(e) => update(a.id, { description: e.target.value })} />
          </ItemCard>
        ))}
      </div>
      <AddButton onClick={add} label="Add award" />
    </Section>
  );
}

// ---------- Volunteer ----------
export function VolunteerSection({ data, setItems }: { data: ResumeData; setItems: (i: VolunteerItem[]) => void }) {
  const update = (id: string, patch: Partial<VolunteerItem>) => setItems(data.volunteer.map((x) => x.id === id ? { ...x, ...patch } : x));
  const add = () => setItems([...data.volunteer, { id: uid(), organization: '', role: '', startDate: '', endDate: '', description: '' }]);
  const del = (id: string) => setItems(data.volunteer.filter((x) => x.id !== id));
  return (
    <Section title="Volunteer Experience" icon={<Heart size={18} />} count={data.volunteer.length}>
      <div className="space-y-2.5">
        {data.volunteer.map((v) => (
          <ItemCard key={v.id} onDelete={() => del(v.id)}>
            <div className="grid sm:grid-cols-2 gap-2.5">
              <Input label="Role" value={v.role} onChange={(e) => update(v.id, { role: e.target.value })} />
              <Input label="Organization" value={v.organization} onChange={(e) => update(v.id, { organization: e.target.value })} />
              <Input label="Start" type="month" value={v.startDate} onChange={(e) => update(v.id, { startDate: e.target.value })} />
              <Input label="End" type="month" value={v.endDate} onChange={(e) => update(v.id, { endDate: e.target.value })} />
            </div>
            <Textarea label="Description" value={v.description} onChange={(e) => update(v.id, { description: e.target.value })} />
          </ItemCard>
        ))}
      </div>
      <AddButton onClick={add} label="Add volunteer" />
    </Section>
  );
}

// ---------- References ----------
export function ReferencesSection({ data, setItems }: { data: ResumeData; setItems: (i: ReferenceItem[]) => void }) {
  const update = (id: string, patch: Partial<ReferenceItem>) => setItems(data.references.map((x) => x.id === id ? { ...x, ...patch } : x));
  const add = () => setItems([...data.references, { id: uid(), name: '', relationship: '', email: '', phone: '' }]);
  const del = (id: string) => setItems(data.references.filter((x) => x.id !== id));
  return (
    <Section title="References" icon={<Link2 size={18} />} count={data.references.length}>
      <div className="space-y-2.5">
        {data.references.map((r) => (
          <ItemCard key={r.id} onDelete={() => del(r.id)}>
            <div className="grid sm:grid-cols-2 gap-2.5">
              <Input label="Name" value={r.name} onChange={(e) => update(r.id, { name: e.target.value })} />
              <Input label="Relationship" value={r.relationship} onChange={(e) => update(r.id, { relationship: e.target.value })} />
              <Input label="Email" value={r.email} onChange={(e) => update(r.id, { email: e.target.value })} />
              <Input label="Phone" value={r.phone} onChange={(e) => update(r.id, { phone: e.target.value })} />
            </div>
          </ItemCard>
        ))}
      </div>
      <AddButton onClick={add} label="Add reference" />
    </Section>
  );
}

// ---------- Interests ----------
export function InterestsSection({ data, setItems }: { data: ResumeData; setItems: (i: InterestItem[]) => void }) {
  const [val, setVal] = useState('');
  const add = () => { if (!val.trim()) return; setItems([...data.interests, { id: uid(), name: val.trim() }]); setVal(''); };
  const del = (id: string) => setItems(data.interests.filter((x) => x.id !== id));
  return (
    <Section title="Interests" icon={<Sparkles size={18} />} count={data.interests.length}>
      <div className="flex gap-2">
        <Input placeholder="Add an interest" value={val} onChange={(e) => setVal(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && add()} />
        <Button onClick={add} className="shrink-0"><Plus size={16} /></Button>
      </div>
      <div className="flex flex-wrap gap-1.5 mt-2">
        <AnimatePresence>
          {data.interests.map((i) => (
            <motion.span key={i.id} layout initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.7 }}
              className="inline-flex items-center gap-1.5 pl-2.5 pr-1.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200">
              {i.name}
              <button onClick={() => del(i.id)} className="h-4 w-4 rounded flex items-center justify-center hover:bg-black/10 dark:hover:bg-white/20">
                <span className="text-[14px] leading-none">×</span>
              </button>
            </motion.span>
          ))}
        </AnimatePresence>
      </div>
    </Section>
  );
}

// ---------- Socials ----------
export function SocialsSection({ data, setItems }: { data: ResumeData; setItems: (i: SocialLink[]) => void }) {
  const update = (id: string, patch: Partial<SocialLink>) => setItems(data.socials.map((x) => x.id === id ? { ...x, ...patch } : x));
  const add = () => setItems([...data.socials, { id: uid(), platform: '', url: '' }]);
  const del = (id: string) => setItems(data.socials.filter((x) => x.id !== id));
  return (
    <Section title="Social Links" icon={<Link2 size={18} />} count={data.socials.length}>
      <div className="space-y-2.5">
        {data.socials.map((s) => (
          <ItemCard key={s.id} onDelete={() => del(s.id)}>
            <div className="grid grid-cols-2 gap-2.5">
              <Input label="Platform" value={s.platform} onChange={(e) => update(s.id, { platform: e.target.value })} placeholder="LinkedIn" />
              <Input label="URL" value={s.url} onChange={(e) => update(s.id, { url: e.target.value })} placeholder="linkedin.com/in/..." />
            </div>
          </ItemCard>
        ))}
      </div>
      <AddButton onClick={add} label="Add link" />
    </Section>
  );
}

// ---------- Custom ----------
export function CustomSection({ data, setItems }: { data: ResumeData; setItems: (i: CustomSectionItem[]) => void }) {
  const update = (id: string, patch: Partial<CustomSectionItem>) => setItems(data.custom.map((x) => x.id === id ? { ...x, ...patch } : x));
  const add = () => setItems([...data.custom, { id: uid(), title: '', content: '' }]);
  const del = (id: string) => setItems(data.custom.filter((x) => x.id !== id));
  return (
    <Section title="Custom Sections" icon={<Type size={18} />} count={data.custom.length}>
      <div className="space-y-2.5">
        {data.custom.map((c) => (
          <ItemCard key={c.id} onDelete={() => del(c.id)}>
            <Input label="Title" value={c.title} onChange={(e) => update(c.id, { title: e.target.value })} />
            <Textarea label="Content" value={c.content} onChange={(e) => update(c.id, { content: e.target.value })} />
          </ItemCard>
        ))}
      </div>
      <AddButton onClick={add} label="Add custom section" />
    </Section>
  );
}

export const SECTION_COMPONENTS: Record<SectionKey, React.ComponentType<any>> = {
  personal: PersonalSection,
  summary: SummarySection,
  experience: ExperienceSection,
  education: EducationSection,
  skills: SkillsSection,
  projects: ProjectsSection,
  certificates: CertificatesSection,
  languages: LanguagesSection,
  awards: AwardsSection,
  volunteer: VolunteerSection,
  references: ReferencesSection,
  interests: InterestsSection,
  socials: SocialsSection,
  custom: CustomSection,
};
