export interface Project {
  id: string;
  name: string;
  tagline: string;
  category: 'residential' | 'commercial' | 'industrial' | 'infrastructure' | 'renovation' | 'luxury-villas' | 'corporate-offices';
  location: string;
  year: number;
  size: string;
  status: 'Completed' | 'Ongoing';
  description: string;
  image: string;
  challenge: string;
  solution: string;
  materials: string[];
  specifications: {
    label: string;
    value: string;
  }[];
  timeline: {
    phase: string;
    duration: string;
    status: string;
  }[];
  testimonial?: {
    author: string;
    role: string;
    quote: string;
  };
}

export interface Service {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  icon: string;
  benefits: string[];
  process: string[];
  gallery: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  salary: string;
  requirements: string[];
  benefits: string[];
}

export interface TestimonialItem {
  id: string;
  author: string;
  company: string;
  role: string;
  rating: number;
  text: string;
  image: string;
  projectType: string;
  location: string;
  isVideo?: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  category: 'villas' | 'commercial' | 'industrial' | 'interiors' | 'progress' | 'details';
  description: string;
}
