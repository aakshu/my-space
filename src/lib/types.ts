export interface Social {
  github?: string;
  linkedin?: string;
  twitter?: string;
}

export interface HomeMeta {
  name: string;
  title: string;
  bio: string;
  skills: string[];
  socials: Social;
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
}

export interface Hobby {
  name: string;
  description: string;
}

export interface AboutMeta {
  title: string;
  description: string;
  location: string;
  skills: string[];
  education: Education[];
  hobbies: Hobby[];
}

export interface Job {
  company: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface ExperienceMeta {
  title: string;
  description: string;
  jobs: Job[];
}

export interface Project {
  name: string;
  description: string;
  tech: string[];
  link: string;
}

export interface ProjectsMeta {
  title: string;
  description: string;
  projects: Project[];
}

export interface ContactMeta {
  title: string;
  description: string;
  email: string;
  location: string;
  socials: Social;
}

export interface BlogPostMeta {
  title: string;
  description: string;
  date: string;
  tags: string[];
}

export interface BlogPost {
  slug: string;
  content: string;
  meta: BlogPostMeta;
}
