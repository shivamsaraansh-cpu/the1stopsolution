// The demo websites we show visitors. They live in their own repo (the1stopsolution-demos) and
// are hosted at DEMOS_URL; this site only links to them. Their names and descriptions are in
// src/i18n/<language>/sections.ts (`demos`).
//
// Adding a demo: its `id` is its folder name in the demos repo. Save its og.jpg as a 1000px wide
// src/assets/demos/<id>.webp, add it here, and add its text in every language.
import type { ImageMetadata } from 'astro';

const DEMOS_URL = 'https://demos.the1stopsolution.in';

/** Groups on /demos, in the order shown. Also their link: /demos#health. */
export const INDUSTRIES = ['education', 'health', 'travel', 'food-fitness', 'real-estate', 'events'] as const;
export type IndustryId = (typeof INDUSTRIES)[number];

export const DEMOS = [
  { id: 'education-coaching-centre', industry: 'education' },
  { id: 'education-preschool', industry: 'education' },
  { id: 'health-dental-clinic', industry: 'health' },
  { id: 'health-hospital', industry: 'health' },
  { id: 'travel-tour-operator', industry: 'travel' },
  { id: 'travel-taxi-service', industry: 'travel' },
  { id: 'restaurant-fine-dining', industry: 'food-fitness' },
  { id: 'fitness-gym', industry: 'food-fitness' },
  { id: 'real-estate-luxury-agency', industry: 'real-estate' },
  { id: 'real-estate-farmland', industry: 'real-estate' },
  { id: 'events-dj-service', industry: 'events' },
] as const satisfies { id: string; industry: IndustryId }[];
export type DemoId = (typeof DEMOS)[number]['id'];

/** The three shown on the home page and /website-development. */
export const FEATURED_DEMOS: DemoId[] = ['education-coaching-centre', 'health-dental-clinic', 'restaurant-fine-dining'];

const images = import.meta.glob<ImageMetadata>('../assets/demos/*.webp', { eager: true, import: 'default' });

/** Screenshot of the demo. Stops the build if it's missing. */
export function demoImage(id: DemoId): ImageMetadata {
  const image = images[`../assets/demos/${id}.webp`];
  if (!image) throw new Error(`src/assets/demos/${id}.webp is missing`);
  return image;
}

export function demoLink(id: DemoId): string {
  return `${DEMOS_URL}/${id}/`;
}
