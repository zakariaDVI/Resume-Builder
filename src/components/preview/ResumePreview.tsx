import { forwardRef } from 'react';
import type { Resume, ResumeData, ResumeStyle, SectionKey } from '../../types';
import { sectionLabel } from '../../lib/resumeScore';

interface Props {
  resume: Resume;
  scale?: number;
}

const monthFmt = (s: string) => {
  if (!s) return '';
  const [y, m] = s.split('-');
  if (m) {
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return `${months[parseInt(m, 10) - 1]} ${y}`;
  }
  return y;
};

const Photo = ({ data, style }: { data: ResumeData; style: ResumeStyle }) => {
  if (!data.personal.photo) return null;
  const radius = style.photoShape === 'circle' ? '50%' : style.photoShape === 'rounded' ? '12px' : '0';
  return (
    <img
      src={data.personal.photo}
      alt={data.personal.fullName}
      style={{ borderRadius: radius, width: 80, height: 80, objectFit: 'cover' }}
    />
  );
};

const SectionTitle = ({ children, style }: { children: string; style: ResumeStyle }) => (
  <h3 style={{ color: style.accentColor, fontSize: style.fontSize * 0.85, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
    {children}
  </h3>
);

function renderSection(key: SectionKey, data: ResumeData, style: ResumeStyle): React.ReactNode {
  switch (key) {
    case 'personal':
      return null;
    case 'summary':
      return data.personal.summary ? (
        <section>
          <SectionTitle style={style}>Summary</SectionTitle>
          <p style={{ lineHeight: style.lineHeight, fontSize: style.fontSize }}>{data.personal.summary}</p>
        </section>
      ) : null;
    case 'experience':
      return data.experience.length ? (
        <section>
          <SectionTitle style={style}>Experience</SectionTitle>
          <div className="space-y-3">
            {data.experience.map((e) => (
              <div key={e.id}>
                <div className="flex justify-between items-baseline">
                  <span style={{ fontWeight: 600, fontSize: style.fontSize }}>{e.position}</span>
                  <span style={{ fontSize: style.fontSize * 0.82, opacity: 0.7 }}>
                    {monthFmt(e.startDate)} – {e.current ? 'Present' : monthFmt(e.endDate)}
                  </span>
                </div>
                <div style={{ fontSize: style.fontSize * 0.88, opacity: 0.8 }}>{[e.company, e.location].filter(Boolean).join(' · ')}</div>
                {e.description && (
                  <p className="mt-1" style={{ lineHeight: style.lineHeight, fontSize: style.fontSize * 0.9, whiteSpace: 'pre-line' }}>
                    {e.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      ) : null;
    case 'education':
      return data.education.length ? (
        <section>
          <SectionTitle style={style}>Education</SectionTitle>
          <div className="space-y-2">
            {data.education.map((e) => (
              <div key={e.id}>
                <div className="flex justify-between items-baseline">
                  <span style={{ fontWeight: 600, fontSize: style.fontSize }}>{e.degree}{e.field ? ` in ${e.field}` : ''}</span>
                  <span style={{ fontSize: style.fontSize * 0.82, opacity: 0.7 }}>{monthFmt(e.startDate)} – {monthFmt(e.endDate)}</span>
                </div>
                <div style={{ fontSize: style.fontSize * 0.88, opacity: 0.8 }}>{e.institution}{e.grade ? ` · ${e.grade}` : ''}</div>
                {e.description && <p style={{ lineHeight: style.lineHeight, fontSize: style.fontSize * 0.88 }}>{e.description}</p>}
              </div>
            ))}
          </div>
        </section>
      ) : null;
    case 'skills':
      return data.skills.length ? (
        <section>
          <SectionTitle style={style}>Skills</SectionTitle>
          <div className="flex flex-wrap gap-1.5">
            {data.skills.map((s) => (
              <span key={s.id} style={{ fontSize: style.fontSize * 0.85, padding: '2px 8px', borderRadius: style.borderRadius, background: `${style.accentColor}22`, color: style.accentColor }}>
                {s.name}
              </span>
            ))}
          </div>
        </section>
      ) : null;
    case 'projects':
      return data.projects.length ? (
        <section>
          <SectionTitle style={style}>Projects</SectionTitle>
          <div className="space-y-2">
            {data.projects.map((p) => (
              <div key={p.id}>
                <div className="flex justify-between items-baseline">
                  <span style={{ fontWeight: 600, fontSize: style.fontSize }}>{p.name}</span>
                  {p.link && <span style={{ fontSize: style.fontSize * 0.82, opacity: 0.7 }}>{p.link}</span>}
                </div>
                {p.technologies && <div style={{ fontSize: style.fontSize * 0.82, opacity: 0.7 }}>{p.technologies}</div>}
                {p.description && <p style={{ lineHeight: style.lineHeight, fontSize: style.fontSize * 0.9 }}>{p.description}</p>}
              </div>
            ))}
          </div>
        </section>
      ) : null;
    case 'certificates':
      return data.certificates.length ? (
        <section>
          <SectionTitle style={style}>Certificates</SectionTitle>
          <div className="space-y-1.5">
            {data.certificates.map((c) => (
              <div key={c.id} className="flex justify-between items-baseline">
                <span style={{ fontSize: style.fontSize * 0.9 }}>{c.name} — <span style={{ opacity: 0.7 }}>{c.issuer}</span></span>
                <span style={{ fontSize: style.fontSize * 0.82, opacity: 0.7 }}>{monthFmt(c.date)}</span>
              </div>
            ))}
          </div>
        </section>
      ) : null;
    case 'languages':
      return data.languages.length ? (
        <section>
          <SectionTitle style={style}>Languages</SectionTitle>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {data.languages.map((l) => (
              <span key={l.id} style={{ fontSize: style.fontSize * 0.9 }}>{l.name} <span style={{ opacity: 0.6 }}>({l.proficiency})</span></span>
            ))}
          </div>
        </section>
      ) : null;
    case 'awards':
      return data.awards.length ? (
        <section>
          <SectionTitle style={style}>Awards</SectionTitle>
          <div className="space-y-1.5">
            {data.awards.map((a) => (
              <div key={a.id} className="flex justify-between items-baseline">
                <span style={{ fontSize: style.fontSize * 0.9 }}>{a.title} — <span style={{ opacity: 0.7 }}>{a.issuer}</span></span>
                <span style={{ fontSize: style.fontSize * 0.82, opacity: 0.7 }}>{monthFmt(a.date)}</span>
              </div>
            ))}
          </div>
        </section>
      ) : null;
    case 'volunteer':
      return data.volunteer.length ? (
        <section>
          <SectionTitle style={style}>Volunteer</SectionTitle>
          <div className="space-y-2">
            {data.volunteer.map((v) => (
              <div key={v.id}>
                <div className="flex justify-between items-baseline">
                  <span style={{ fontWeight: 600, fontSize: style.fontSize * 0.95 }}>{v.role}</span>
                  <span style={{ fontSize: style.fontSize * 0.82, opacity: 0.7 }}>{monthFmt(v.startDate)} – {monthFmt(v.endDate)}</span>
                </div>
                <div style={{ fontSize: style.fontSize * 0.88, opacity: 0.8 }}>{v.organization}</div>
                {v.description && <p style={{ lineHeight: style.lineHeight, fontSize: style.fontSize * 0.88 }}>{v.description}</p>}
              </div>
            ))}
          </div>
        </section>
      ) : null;
    case 'references':
      return data.references.length ? (
        <section>
          <SectionTitle style={style}>References</SectionTitle>
          <div className="grid grid-cols-2 gap-2">
            {data.references.map((r) => (
              <div key={r.id}>
                <div style={{ fontWeight: 600, fontSize: style.fontSize * 0.9 }}>{r.name}</div>
                <div style={{ fontSize: style.fontSize * 0.82, opacity: 0.7 }}>{r.relationship}</div>
                <div style={{ fontSize: style.fontSize * 0.82, opacity: 0.7 }}>{r.email}</div>
              </div>
            ))}
          </div>
        </section>
      ) : null;
    case 'interests':
      return data.interests.length ? (
        <section>
          <SectionTitle style={style}>Interests</SectionTitle>
          <div style={{ fontSize: style.fontSize * 0.9 }}>{data.interests.map((i) => i.name).join(' · ')}</div>
        </section>
      ) : null;
    case 'socials':
      return data.socials.length ? (
        <section>
          <SectionTitle style={style}>Links</SectionTitle>
          <div className="space-y-0.5">
            {data.socials.map((s) => (
              <div key={s.id} style={{ fontSize: style.fontSize * 0.88 }}>{s.platform}: {s.url}</div>
            ))}
          </div>
        </section>
      ) : null;
    case 'custom':
      return data.custom.length ? (
        <div className="space-y-3">
          {data.custom.map((c) => (
            <section key={c.id}>
              <SectionTitle style={style}>{c.title}</SectionTitle>
              <p style={{ lineHeight: style.lineHeight, fontSize: style.fontSize * 0.9, whiteSpace: 'pre-line' }}>{c.content}</p>
            </section>
          ))}
        </div>
      ) : null;
    default:
      return null;
  }
}

export const ResumePreview = forwardRef<HTMLDivElement, Props>(({ resume, scale = 1 }, ref) => {
  const { data, style } = resume;
  const fontFamily = style.fontFamily;
  const width = style.paperSize === 'a4' ? 794 : 816; // px at 96dpi
  const height = style.paperSize === 'a4' ? 1123 : 1056;
  const padding = style.pageMargins;

  const baseStyle: React.CSSProperties = {
    fontFamily: `'${fontFamily}', sans-serif`,
    fontSize: style.fontSize,
    lineHeight: style.lineHeight,
    color: style.primaryColor,
    width,
    minHeight: height,
    padding,
    borderRadius: 0,
    boxSizing: 'border-box',
  };

  const header = (
    <header>
      <div className="flex items-center gap-4">
        <Photo data={data} style={style} />
        <div className="flex-1">
          <h1 style={{ fontSize: style.fontSize * 2.2, fontWeight: 800, lineHeight: 1.1, color: style.primaryColor }}>
            {data.personal.fullName || 'Your Name'}
          </h1>
          <p style={{ fontSize: style.fontSize * 1.1, color: style.accentColor, fontWeight: 500 }}>
            {data.personal.jobTitle || 'Your Title'}
          </p>
        </div>
      </div>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-0.5" style={{ fontSize: style.fontSize * 0.82, opacity: 0.75 }}>
        {data.personal.email && <span>{data.personal.email}</span>}
        {data.personal.phone && <span>{data.personal.phone}</span>}
        {data.personal.location && <span>{data.personal.location}</span>}
        {data.personal.website && <span>{data.personal.website}</span>}
      </div>
    </header>
  );

  const sections = style.sectionOrder.filter((k) => k !== 'personal').map((k) => (
    <div key={k}>{renderSection(k, data, style)}</div>
  )).filter((n) => n);

  let layout: React.ReactNode;
  const Template = TEMPLATES[style.template] || TEMPLATES.modern;
  layout = <Template data={data} style={style} header={header} sections={sections} baseStyle={baseStyle} />;

  return (
    <div
      ref={ref}
      className={`resume-page print-area ${style.darkResume ? 'resume-dark' : ''}`}
      style={{
        ...baseStyle,
        transform: `scale(${scale})`,
        transformOrigin: 'top center',
        width,
        minHeight: height,
        background: style.darkResume ? '#1a1a2e' : '#ffffff',
        color: style.darkResume ? '#e8e8f0' : style.primaryColor,
      }}
    >
      {layout}
    </div>
  );
});
ResumePreview.displayName = 'ResumePreview';

interface TemplateProps {
  data: ResumeData;
  style: ResumeStyle;
  header: React.ReactNode;
  sections: React.ReactNode[];
  baseStyle: React.CSSProperties;
}

const TEMPLATES: Record<string, (p: TemplateProps) => React.ReactNode> = {
  modern: ({ header, sections, style }) => (
    <div className="flex gap-6 h-full">
      <aside style={{ width: '34%', background: style.accentColor, color: '#fff', padding: 16, borderRadius: style.borderRadius, margin: -16, marginLeft: -16, marginRight: 0 }}>
        {sections.filter((_, i) => i < 3)}
      </aside>
      <main className="flex-1 space-y-4">
        {header}
        {sections.filter((_, i) => i >= 3)}
      </main>
    </div>
  ),
  minimal: ({ header, sections, style }) => (
    <div className="space-y-5">
      {header}
      <div className="space-y-4">{sections}</div>
    </div>
  ),
  professional: ({ header, sections }) => (
    <div className="space-y-4">
      <div className="border-b-2 pb-3 mb-2" style={{ borderColor: 'currentColor' }}>{header}</div>
      <div className="space-y-4">{sections}</div>
    </div>
  ),
  executive: ({ header, sections, style }) => (
    <div className="space-y-5" style={{ fontFamily: `'Source Serif 4', serif` }}>
      <div className="text-center border-b pb-3" style={{ borderColor: style.accentColor }}>{header}</div>
      <div className="space-y-4">{sections}</div>
    </div>
  ),
  corporate: ({ header, sections, style }) => (
    <div className="space-y-4">
      <div className="py-3 px-4 rounded-lg" style={{ background: `${style.accentColor}15` }}>{header}</div>
      <div className="space-y-4">{sections}</div>
    </div>
  ),
  creative: ({ header, sections, style }) => (
    <div className="space-y-4">
      <div className="rounded-2xl p-5 text-white" style={{ background: `linear-gradient(135deg, ${style.accentColor}, ${style.primaryColor})` }}>
        {header}
      </div>
      <div className="space-y-4">{sections}</div>
    </div>
  ),
  developer: ({ header, sections, style }) => (
    <div className="space-y-4" style={{ fontFamily: `'JetBrains Mono', monospace` }}>
      <div className="border-l-4 pl-4" style={{ borderColor: style.accentColor }}>{header}</div>
      <div className="space-y-4">{sections}</div>
    </div>
  ),
  ats: ({ header, sections }) => (
    <div className="space-y-4">
      <div className="text-center">{header}</div>
      <div className="space-y-4">{sections}</div>
    </div>
  ),
  elegant: ({ header, sections, style }) => (
    <div className="space-y-5" style={{ fontFamily: `'Lora', serif` }}>
      <div className="text-center">{header}</div>
      <div className="w-16 h-px mx-auto" style={{ background: style.accentColor }} />
      <div className="space-y-4">{sections}</div>
    </div>
  ),
  startup: ({ header, sections, style, data }) => (
    <div className="space-y-4" style={{ fontFamily: `'Poppins', sans-serif` }}>
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-2xl flex items-center justify-center text-white text-xl font-bold shrink-0" style={{ background: style.accentColor }}>
          {(data.personal.fullName || 'R').charAt(0).toUpperCase()}
        </div>
        {header}
      </div>
      <div className="space-y-4">{sections}</div>
    </div>
  ),
  designer: ({ header, sections, style }) => (
    <div className="space-y-5" style={{ fontFamily: `'Playfair Display', serif` }}>
      <div className="flex items-end justify-between border-b pb-3" style={{ borderColor: style.accentColor }}>
        {header}
      </div>
      <div className="grid grid-cols-2 gap-4">{sections}</div>
    </div>
  ),
  classic: ({ header, sections, style }) => (
    <div className="space-y-4" style={{ fontFamily: `'Merriweather', serif` }}>
      <div className="text-center border-b pb-3">{header}</div>
      <div className="space-y-4">{sections}</div>
    </div>
  ),
};
