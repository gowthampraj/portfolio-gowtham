export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  name: string;
  category: string;
  description: string;
  contribution: string;
  technologies: readonly string[];
  featured: boolean;
  period?: string;
  links?: readonly ProjectLink[];
}
