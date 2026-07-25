export type ServiceCategory = 'all' | 'sites' | 'landing' | 'seo';

export interface Service {
  id: string;
  category: ServiceCategory;
  title: string;
  subtitle: string;
  iconName: string;
  description: string;
  deliverables: string[];
  idealFor: string;
  badge?: string;
  featured?: boolean;
}

export interface Project {
  id: string;
  name: string;
  category: 'institucional' | 'landing' | 'ecommerce' | 'saas' | 'saude_advocacia';
  categoryLabel: string;
  image: string;
  client: string;
  segment: string;
  metrics: {
    primary: string;
    secondary: string;
    pagespeed: number;
  };
  objective: string;
  solution: string;
  expectedOutcome: string;
  technologies: string[];
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  text: string;
  rating: number;
  projectType: string;
  verifiedBadge: string;
  date: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'prazos' | 'tecnologia' | 'investimento' | 'suporte' | 'seo';
}

export interface ComparisonItem {
  feature: string;
  stevenXcorp: string;
  stevenXcorpHighlight: boolean;
  others: string;
}

export interface EstimationState {
  projectType: 'site' | 'landing' | 'ecommerce' | 'redesign' | 'custom';
  features: string[];
  timeline: 'express' | 'standard' | 'planned';
  seoLevel: 'basic' | 'pro' | 'domination';
  maintenance: boolean;
}

export interface AuditImprovement {
  category: string;
  issue: string;
  solution: string;
}

export interface AuditResult {
  score: number;
  headline: string;
  summary: string;
  improvements: AuditImprovement[];
  estimatedROI: string;
  recommendedPackage: string;
}
