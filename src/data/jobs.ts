import type {DestinationSlug} from './destinations';

export const jobLanguages = ['english', 'french', 'german'] as const;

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
    country: 'armenia',
    languages: ['english', 'french'],
    contract: 'permanent'
  },
  {
    id: 'warehouse-manager',
    country: 'armenia',
    languages: ['english', 'french'],
    contract: 'permanent'
  },
  {
    id: 'financial-analyst',
    country: 'belgium',
    languages: ['english', 'french'],
    contract: 'permanent'
  },
  {
    id: 'customer-support-specialist',
    country: 'belgium',
    languages: ['english', 'french'],
    contract: 'fixedTerm'
  },
  {
    id: 'mechanical-engineer',
    country: 'bulgaria',
    languages: ['english', 'german'],
    contract: 'permanent'
  },
  {
    id: 'nurse',
    country: 'bulgaria',
    languages: ['english', 'german'],
    contract: 'permanent'
  },
  {
    id: 'hospitality-manager',
    country: 'croatia',
    languages: ['english', 'german'],
    contract: 'permanent'
  },
  {
    id: 'frontend-developer',
    country: 'germany',
    languages: ['german', 'english'],
    contract: 'fixedTerm'
  },
  {
    id: 'logistics-coordinator',
    country: 'germany',
    languages: ['german', 'english'],
    contract: 'permanent'
  },
  {
    id: 'marketing-assistant',
    country: 'hungary',
    languages: ['english', 'german'],
    contract: 'internship'
  },
  {
    id: 'data-analyst',
    country: 'hungary',
    languages: ['english', 'french'],
    contract: 'permanent'
  }
];

export function getLanguageOptions(): JobLanguage[] {
  const available = new Set(jobs.flatMap((job) => job.languages));

  return jobLanguages.filter((language) => available.has(language));
}
