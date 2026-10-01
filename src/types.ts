export interface NavItem {
  name: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  subServices: string[];
  icon: string;
  tag: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  deliverables?: string[];
  icon: string;
}

export interface WhyChoosePoint {
  title: string;
  description: string;
  highlight: string;
  icon: string;
}

export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  priceDisplay: string;
  period?: string;
  description: string;
  isPopular?: boolean;
  features: string[];
  idealFor: string;
  deliveryEstimate: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  industry: string;
  country: string;
  description: string;
  technologies: string[];
  projectLink?: string;
  badge: 'Concept Project' | 'Client Project' | 'CONCEPT PROJECT';
  accentColor: string;
  aspectRatio?: string;
  previewUrl?: string;
  keyFeatures: string[];
}

export interface CaseStudyItem {
  id: string;
  client: string;
  industry: string;
  challenge: string;
  solution: string;
  development: string;
  outcome: string;
  isPlaceholder?: boolean;
}

export interface TechCategory {
  category: string;
  description: string;
  tools: string[];
  icon: string;
}

export interface QualityCheckItem {
  title: string;
  detail: string;
  category: 'User Experience' | 'Engineering' | 'Performance & Security';
}

export interface LaunchStep {
  stage: string;
  title: string;
  description: string;
  tasks: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}

export interface ContactFormData {
  name: string;
  businessName: string;
  email: string;
  country: string;
  projectType: string;
  budget: string;
  timeline: string;
  projectDetails: string;
}
