import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import uiData from '../content/ui.json';
import aboutData from '../content/about.json';
import experienceData from '../content/experience.json';
import educationData from '../content/education.json';
import skillsData from '../content/skills.json';
import projectsData from '../content/projects.json';
import contactData from '../content/contact.json';

export type Lang = 'en' | 'it';

// PDFs are cached for a day: a content hash in the link makes a new CV show up right after a deploy.
const cvHash = createHash('sha256').update(readFileSync('public/cv.pdf')).digest('hex').slice(0, 8);

function build(lang: Lang) {
  const ui = (uiData as any)[lang];
  return {
    ...ui,
    cvFile: `${ui.cvFile}?v=${cvHash}`,
    about: (aboutData as any)[lang],
    experience: (experienceData as any)[lang],
    skills: (skillsData as any)[lang],
    education: (educationData as any)[lang],
    projectsData: (projectsData as any)[lang],
    contact: (contactData as any)[lang],
  };
}

export const translations = {
  en: build('en'),
  it: build('it'),
} as const;

export function t(lang: Lang) {
  return translations[lang];
}
