export type Page = 'accueil' | 'about' | 'activites' | 'projets' | 'partenaires' | 'blog' | 'galerie' | 'contact' | 'mentions' | 'admin';

export interface Candidature {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  projectSector: string;
  capitalRange: string;
  message: string;
  date: string;
  status: 'non_lu' | 'lu' | 'traite' | 'archive';
}

export interface Service {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  icon: string;
}

export interface Project {
  id: string;
  title: string;
  category: 'participation' | 'financement' | 'maturation';
  status: 'en_cours' | 'termine';
  sector: string;
  location: string;
  description: string;
  longDescription: string;
  maturity: number; // 0 to 100%
  date: string;
  image: string;
}

export interface Article {
  slug: string;
  title: string;
  category: 'finance' | 'rse' | 'economie' | 'strategie';
  date: string;
  readingTime: string;
  author: string;
  image: string;
  excerpt: string;
  content: string; // Markdown supported
}

export interface Partner {
  id: string;
  name: string;
  logo: string;
  type: 'public' | 'prive' | 'international';
  description: string;
}

export interface VideoItem {
  id: string;
  title: string;
  thumbnail: string;
  videoUrl: string; // Embed or placeholder
  category: 'business' | 'rse' | 'interviews';
  duration: string;
}

export interface PhotoItem {
  id: string;
  title: string;
  category: 'office' | 'projets' | 'events';
  image: string;
}

export interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
}
