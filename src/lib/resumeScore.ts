import type { Resume, ResumeData, SectionKey } from '../types';

export function calcCompletion(data: ResumeData): { percent: number; checklist: Record<string, boolean> } {
  const checks = {
    fullName: !!data.personal.fullName.trim(),
    jobTitle: !!data.personal.jobTitle.trim(),
    email: !!data.personal.email.trim(),
    phone: !!data.personal.phone.trim(),
    summary: data.personal.summary.trim().length > 40,
    experience: data.experience.length > 0,
    education: data.education.length > 0,
    skills: data.skills.length >= 3,
    projects: data.projects.length > 0,
  };
  const total = Object.keys(checks).length;
  const done = Object.values(checks).filter(Boolean).length;
  return { percent: Math.round((done / total) * 100), checklist: checks };
}

export function calcATSScore(data: ResumeData): number {
  let score = 0;
  if (data.personal.fullName) score += 10;
  if (data.personal.email) score += 8;
  if (data.personal.phone) score += 8;
  if (data.personal.location) score += 6;
  if (data.personal.summary.length > 80) score += 18;
  if (data.experience.length >= 1) score += 20;
  if (data.experience.length >= 2) score += 10;
  if (data.experience.some((e) => e.description.length > 60)) score += 10;
  if (data.education.length >= 1) score += 10;
  return Math.min(100, score);
}

export function keywordSuggestions(data: ResumeData): string[] {
  const text = JSON.stringify(data).toLowerCase();
  const good = ['led', 'built', 'shipped', 'improved', 'increased', 'reduced', 'launched', 'designed', 'optimized', 'managed', 'collaborated', 'delivered'];
  return good.filter((k) => !text.includes(k));
}

export function resumeTips(data: ResumeData): string[] {
  const tips: string[] = [];
  if (data.personal.summary.length < 80) tips.push('Add a longer professional summary (80+ characters) to strengthen your intro.');
  if (data.experience.some((e) => e.description.length < 60)) tips.push('Expand experience descriptions with concrete achievements and metrics.');
  if (data.skills.length < 5) tips.push('Add more skills — aim for at least 5 to pass keyword filters.');
  if (!data.experience.some((e) => /\d/.test(e.description))) tips.push('Quantify impact with numbers (e.g. "lifted activation 24%").');
  if (data.projects.length === 0) tips.push('Add a project or two to showcase real work.');
  return tips.slice(0, 4);
}

export function spellCheckIssues(data: ResumeData): { field: string; word: string; suggestion: string }[] {
  const common = [
    { w: 'recieve', s: 'receive' },
    { w: 'seperate', s: 'separate' },
    { w: 'occured', s: 'occurred' },
    { w: 'managment', s: 'management' },
    { w: 'responsibilty', s: 'responsibility' },
    { w: 'acheived', s: 'achieved' },
    { w: 'definately', s: 'definitely' },
    { w: 'teh', s: 'the' },
    { w: 'adress', s: 'address' },
    { w: 'experiance', s: 'experience' },
  ];
  const issues: { field: string; word: string; suggestion: string }[] = [];
  const scan = (field: string, text: string) => {
    const lower = text.toLowerCase();
    common.forEach((c) => {
      if (lower.includes(c.w)) issues.push({ field, word: c.w, suggestion: c.s });
    });
  };
  scan('Summary', data.personal.summary);
  data.experience.forEach((e) => scan('Experience', e.description));
  data.projects.forEach((p) => scan('Project', p.description));
  return issues;
}

export function sectionLabel(key: SectionKey): string {
  const map: Record<SectionKey, string> = {
    personal: 'Personal Info',
    summary: 'Summary',
    experience: 'Experience',
    education: 'Education',
    skills: 'Skills',
    projects: 'Projects',
    certificates: 'Certificates',
    languages: 'Languages',
    awards: 'Awards',
    volunteer: 'Volunteer',
    references: 'References',
    interests: 'Interests',
    socials: 'Social Links',
    custom: 'Custom',
  };
  return map[key];
}

export function exportResumeJSON(resume: Resume) {
  const blob = new Blob([JSON.stringify(resume, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${resume.name.replace(/\s+/g, '-').toLowerCase()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
