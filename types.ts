export interface Project {
  title: string;
  description: string;
  link: string;
  tech: string[];
  image: string;
}

export interface Education {
  institution: string;
  qualification: string;
  duration: string;
  description?: string;
  skills?: string[];
}

export interface Certificate {
  title: string;
  issuer: string;
  date: string;
  description: string;
  icon: string;
  link?: string;
}

export interface Experience {
  company: string;
  role: string;
  duration: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
  icon: string;
}