export type ID = string;

export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  photo: string; // data URL
  summary: string;
}

export interface ExperienceItem {
  id: ID;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface EducationItem {
  id: ID;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  grade: string;
  description: string;
}

export interface SkillItem {
  id: ID;
  name: string;
  level: number; // 1-5
  category: string;
}

export interface ProjectItem {
  id: ID;
  name: string;
  description: string;
  link: string;
  technologies: string;
}

export interface CertificateItem {
  id: ID;
  name: string;
  issuer: string;
  date: string;
  link: string;
}

export interface LanguageItem {
  id: ID;
  name: string;
  proficiency: 'Beginner' | 'Intermediate' | 'Fluent' | 'Native' | 'Bilingual';
}

export interface AwardItem {
  id: ID;
  title: string;
  issuer: string;
  date: string;
  description: string;
}

export interface VolunteerItem {
  id: ID;
  organization: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface ReferenceItem {
  id: ID;
  name: string;
  relationship: string;
  email: string;
  phone: string;
}

export interface InterestItem {
  id: ID;
  name: string;
}

export interface SocialLink {
  id: ID;
  platform: string;
  url: string;
}

export interface CustomSectionItem {
  id: ID;
  title: string;
  content: string;
}

export type SectionKey =
  | 'personal'
  | 'summary'
  | 'experience'
  | 'education'
  | 'skills'
  | 'projects'
  | 'certificates'
  | 'languages'
  | 'awards'
  | 'volunteer'
  | 'references'
  | 'interests'
  | 'socials'
  | 'custom';

export interface ResumeData {
  personal: PersonalInfo;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillItem[];
  projects: ProjectItem[];
  certificates: CertificateItem[];
  languages: LanguageItem[];
  awards: AwardItem[];
  volunteer: VolunteerItem[];
  references: ReferenceItem[];
  interests: InterestItem[];
  socials: SocialLink[];
  custom: CustomSectionItem[];
}

export type TemplateId =
  | 'modern' | 'minimal' | 'professional' | 'executive' | 'corporate'
  | 'creative' | 'developer' | 'ats' | 'elegant' | 'startup'
  | 'designer' | 'classic';

export interface ResumeStyle {
  template: TemplateId;
  accentColor: string;
  primaryColor: string;
  fontFamily: string;
  fontSize: number;
  lineHeight: number;
  pageMargins: number;
  borderRadius: number;
  paperSize: 'a4' | 'letter';
  darkResume: boolean;
  photoShape: 'circle' | 'square' | 'rounded';
  sectionOrder: SectionKey[];
}

export interface Resume {
  id: ID;
  name: string;
  createdAt: number;
  updatedAt: number;
  favorite: boolean;
  data: ResumeData;
  style: ResumeStyle;
}

export const TEMPLATE_LIST: { id: TemplateId; name: string; desc: string }[] = [
  { id: 'modern', name: 'Modern', desc: 'Clean two-column with accent sidebar' },
  { id: 'minimal', name: 'Minimal', desc: 'Stripped-back, lots of white space' },
  { id: 'professional', name: 'Professional', desc: 'Timeless single-column layout' },
  { id: 'executive', name: 'Executive', desc: 'Serif, stately, for senior roles' },
  { id: 'corporate', name: 'Corporate', desc: 'Structured and business-ready' },
  { id: 'creative', name: 'Creative', desc: 'Bold header, colorful accents' },
  { id: 'developer', name: 'Developer', desc: 'Mono touches, tech-forward' },
  { id: 'ats', name: 'ATS Friendly', desc: 'Single column, parseable' },
  { id: 'elegant', name: 'Elegant', desc: 'Refined serif typography' },
  { id: 'startup', name: 'Startup', desc: 'Friendly, modern, approachable' },
  { id: 'designer', name: 'Designer', desc: 'Editorial, typographic flair' },
  { id: 'classic', name: 'Classic', desc: 'Traditional and formal' },
];

export const FONT_OPTIONS = [
  'Inter', 'Plus Jakarta Sans', 'Poppins', 'Roboto', 'Lora',
  'Source Serif 4', 'Merriweather', 'Playfair Display', 'JetBrains Mono',
];

export const DEFAULT_STYLE: ResumeStyle = {
  template: 'modern',
  accentColor: '#6366f1',
  primaryColor: '#0f172a',
  fontFamily: 'Inter',
  fontSize: 14,
  lineHeight: 1.5,
  pageMargins: 40,
  borderRadius: 8,
  paperSize: 'a4',
  darkResume: false,
  photoShape: 'circle',
  sectionOrder: ['personal', 'summary', 'experience', 'education', 'skills', 'projects', 'certificates', 'languages', 'awards', 'volunteer', 'references', 'interests', 'socials', 'custom'],
};

export function createEmptyData(): ResumeData {
  return {
    personal: {
      fullName: '',
      jobTitle: '',
      email: '',
      phone: '',
      location: '',
      website: '',
      photo: '',
      summary: '',
    },
    experience: [],
    education: [],
    skills: [],
    projects: [],
    certificates: [],
    languages: [],
    awards: [],
    volunteer: [],
    references: [],
    interests: [],
    socials: [],
    custom: [],
  };
}

export function createEmptyResume(name = 'Untitled Resume'): Resume {
  const now = Date.now();
  return {
    id: crypto.randomUUID(),
    name,
    createdAt: now,
    updatedAt: now,
    favorite: false,
    data: createEmptyData(),
    style: { ...DEFAULT_STYLE },
  };
}

export function createSampleResume(): Resume {
  const r = createEmptyResume('Alex Morgan — Product Designer');
  r.data.personal = {
    fullName: 'Alex Morgan',
    jobTitle: 'Senior Product Designer',
    email: 'alex.morgan@example.com',
    phone: '+1 (415) 555-0182',
    location: 'San Francisco, CA',
    website: 'alexmorgan.design',
    photo: '',
    summary: 'Senior product designer with 8+ years crafting delightful, accessible experiences for fast-growing startups and Fortune 500 brands. Specialize in design systems, prototyping, and shipping product that moves metrics.',
  };
  r.data.experience = [
    {
      id: crypto.randomUUID(),
      company: 'Linear',
      position: 'Senior Product Designer',
      location: 'Remote',
      startDate: '2022-03',
      endDate: '',
      current: true,
      description: 'Led end-to-end design for the Issues and Cycles surfaces, shipping a redesign that lifted activation 24%.\nBuilt and maintained the component library used across 6 product teams.\nPartnered with engineering to ship weekly, owning design QA.',
    },
    {
      id: crypto.randomUUID(),
      company: 'Framer',
      position: 'Product Designer',
      location: 'Amsterdam',
      startDate: '2019-06',
      endDate: '2022-02',
      current: false,
      description: 'Designed the responsive layout engine and animation editor.\nRan 40+ user interviews to validate the onboarding rewrite.',
    },
  ];
  r.data.education = [
    {
      id: crypto.randomUUID(),
      institution: 'Rhode Island School of Design',
      degree: 'BFA',
      field: 'Graphic Design',
      startDate: '2013',
      endDate: '2017',
      grade: 'Summa Cum Laude',
      description: '',
    },
  ];
  r.data.skills = [
    { id: crypto.randomUUID(), name: 'Figma', level: 5, category: 'Design' },
    { id: crypto.randomUUID(), name: 'Prototyping', level: 5, category: 'Design' },
    { id: crypto.randomUUID(), name: 'Design Systems', level: 5, category: 'Design' },
    { id: crypto.randomUUID(), name: 'SwiftUI', level: 3, category: 'Engineering' },
    { id: crypto.randomUUID(), name: 'User Research', level: 4, category: 'Research' },
  ];
  r.data.projects = [
    { id: crypto.randomUUID(), name: 'Orbit UI', description: 'An open-source React component library with 60+ accessible components.', link: 'github.com/orbit-ui', technologies: 'React, TypeScript, Tailwind' },
  ];
  r.data.languages = [
    { id: crypto.randomUUID(), name: 'English', proficiency: 'Native' },
    { id: crypto.randomUUID(), name: 'Dutch', proficiency: 'Intermediate' },
  ];
  r.data.interests = [
    { id: crypto.randomUUID(), name: 'Typography' },
    { id: crypto.randomUUID(), name: 'Cycling' },
    { id: crypto.randomUUID(), name: 'Film photography' },
  ];
  r.data.socials = [
    { id: crypto.randomUUID(), platform: 'Dribbble', url: 'dribbble.com/alexmorgan' },
    { id: crypto.randomUUID(), platform: 'LinkedIn', url: 'linkedin.com/in/alexmorgan' },
  ];
  return r;
}
