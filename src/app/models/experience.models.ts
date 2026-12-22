export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  client?: string;
  domain: string;
  project?: string;
  responsibilities: readonly string[];
  technologies: readonly string[];
}
