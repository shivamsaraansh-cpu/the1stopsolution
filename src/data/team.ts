// The founders, in the order shown. Names, roles and bios are in
// src/i18n/<language>/sections.ts (`team.people`).
import saraansh from '../assets/team-saraansh.webp';
import shivam from '../assets/team-shivam.webp';
import tarun from '../assets/team-tarun.webp';

export const TEAM = [
  { id: 'saraansh', photo: saraansh },
  { id: 'shivam', photo: shivam },
  { id: 'tarun', photo: tarun },
] as const;
export type TeamId = (typeof TEAM)[number]['id'];
