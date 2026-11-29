import {destinations} from './destinations';

export const stats = [
  {key: 'openJobs', value: 251},
  {key: 'visasApproved', value: 1240},
  {key: 'partners', value: 85},
  {key: 'countries', value: destinations.length}
] as const;

export type StatKey = (typeof stats)[number]['key'];
