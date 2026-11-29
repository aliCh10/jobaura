import type {DestinationSlug} from './destinations';

export const jobLanguages = [
  'english',
  'french',
  'german',
  'spanish',
  'dutch',
  'polish',
  'maltese'
] as const;

export type JobLanguage = (typeof jobLanguages)[number];

export const jobContracts = ['permanent', 'fixedTerm', 'internship'] as const;

export type JobContract = (typeof jobContracts)[number];

export type Job = {
  id: string;
  country: DestinationSlug;
  languages: JobLanguage[];
  contract: JobContract;
};

export const jobs: Job[] = [
  {
    id: 'software-engineer',
    country: 'poland',
    languages: ['english', 'polish'],
    contract: 'permanent'
  },
  {
    id: 'warehouse-manager',
    country: 'poland',
    languages: ['english', 'polish'],
    contract: 'permanent'
  },
  {
    id: 'financial-analyst',
    country: 'malta',
    languages: ['english', 'maltese'],
    contract: 'permanent'
  },
  {
    id: 'customer-support-specialist',
    country: 'malta',
    languages: ['english', 'french'],
    contract: 'fixedTerm'
  },
  {
    id: 'mechanical-engineer',
    country: 'germany',
    languages: ['german', 'english'],
    contract: 'permanent'
  },
  {
    id: 'nurse',
    country: 'germany',
    languages: ['german', 'english'],
    contract: 'permanent'
  },
  {
    id: 'hospitality-manager',
    country: 'spain',
    languages: ['spanish', 'english'],
    contract: 'permanent'
  },
  {
    id: 'frontend-developer',
    country: 'spain',
    languages: ['english', 'spanish'],
    contract: 'fixedTerm'
  },
  {
    id: 'logistics-coordinator',
    country: 'netherlands',
    languages: ['english', 'dutch'],
    contract: 'permanent'
  },
  {
    id: 'marketing-assistant',
    country: 'netherlands',
    languages: ['dutch', 'english'],
    contract: 'internship'
  },
  {
    id: 'data-analyst',
    country: 'canada',
    languages: ['english', 'french'],
    contract: 'permanent'
  }
];

export function getLanguageOptions(): JobLanguage[] {
  const available = new Set(jobs.flatMap((job) => job.languages));

  return jobLanguages.filter((language) => available.has(language));
}
