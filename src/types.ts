export interface Treatment {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string; // Lucide icon key
  benefits: string[];
}

export interface AuthorityDetail {
  title: string;
  description: string;
  iconName: string;
}

export interface BeforeAfterCase {
  id: string;
  title: string;
  treatment: string;
  beforeUrl: string;
  afterUrl: string;
  patientComment?: string;
}

export interface Differential {
  title: string;
  description: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  text: string;
  avatarUrl: string;
  treatment: string;
}

export interface Doctor {
  name: string;
  role: string;
  cro: string;
  imageUrl: string;
  bio: string;
  specialties: string[];
  education: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
