/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = 'fr' | 'en';

export type Page = 'home' | 'about' | 'programs' | 'impact' | 'media' | 'involved' | 'contact';

export interface StatCard {
  id: string;
  value: string;
  label: { fr: string; en: string };
  description: { fr: string; en: string };
  iconName: string;
}

export interface Program {
  id: string;
  title: { fr: string; en: string };
  subtitle: { fr: string; en: string };
  summary: { fr: string; en: string };
  description: { fr: string; en: string };
  heroImage: string;
  category: 'biodiversity' | 'forest' | 'education' | 'innovation' | 'community' | 'climate';
  objectives: { fr: string[]; en: string[] };
  impactIndicators: { fr: string[]; en: string[] };
  sdgs: number[]; // SDG numbers e.g. [13, 15, 12, 17]
  gallery: string[];
  timeline: {
    year: string;
    title: { fr: string; en: string };
    desc: { fr: string; en: string };
  }[];
}

export interface CarouselSlide {
  image: string;
  title: { fr: string; en: string };
  subtitle: { fr: string; en: string };
  badge: { fr: string; en: string };
}

export interface BlogItem {
  id: string;
  title: { fr: string; en: string };
  summary: { fr: string; en: string };
  content: { fr: string; en: string };
  image: string;
  date: string;
  category: { fr: string; en: string };
  author: string;
  type: 'news' | 'report' | 'press' | 'video';
  downloadUrl?: string;
  duration?: string; // For videos/podcasts
}

export interface Partner {
  name: string;
  logoUrl?: string;
  type: 'un' | 'state' | 'foundation' | 'intl';
  info: string;
}

export interface Testimonial {
  name: string;
  role: { fr: string; en: string };
  text: { fr: string; en: string };
  avatar: string;
  location: string;
}

export interface TeamMember {
  name: string;
  role: { fr: string; en: string };
  bio: { fr: string; en: string };
  image: string;
}

export interface ProjectRegion {
  id: string;
  name: { fr: string; en: string };
  lat: number;
  lng: number;
  mainActivities: { fr: string[]; en: string[] };
  impactCount: string;
}
