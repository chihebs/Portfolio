export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  email: string;
  phone: string;
  location: string;
  resumeUrl: string;
  avatar: string;
  quote: string;
  social: {
    facebook: string;
    instagram: string;
    linkedin: string;
  };
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatar?: string;
}

export interface Skill {
  name: string;
  level: number;
}

export interface Stat {
  label: string;
  value: string;
}
