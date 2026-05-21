/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Service {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  icon: string; // Lucide icon name
  category: string;
  duration?: string;
  highlights?: string[];
  isSpecialized?: boolean;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string; // Lucide icon name
  treatmentCount: number;
}

export interface Doctor {
  name: string;
  role: string;
  degrees: string[];
  specialty: string;
  experience: string;
  bio: string[];
  image: string;
  registrations: string[];
  achievements: string[];
}

export interface FAQ {
  question: string;
  answer: string;
  category: string;
}

export interface Review {
  id: string;
  author: string;
  role: string; // e.g. "Local Guide", "Patient"
  rating: number; // 1-5
  date: string;
  text: string;
  avatarColor: string; // bg color class
  verified: boolean;
}

export interface GalleryImage {
  id: string;
  title: string;
  category: 'interior' | 'equipment' | 'reception' | 'patient';
  url: string;
}

export interface BeforeAfterPair {
  id: string;
  title: string;
  description: string;
  beforeUrl: string;
  afterUrl: string;
  treatmentName: string;
}
