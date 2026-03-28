export interface WorkExperienceEntry {
  jobTitle: string;
  company: string;
  dateRange: string;
  description: string;
}

export interface ProjectEntry {
  name: string;
  technologies: string;
  description: string;
}

export interface FormData {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  languages: string;
  workExperience: WorkExperienceEntry[];
  projects: ProjectEntry[];
  education: string;
  skills: string;
}

export interface GeneratedResume {
  summary: string;
  skills: string[];
  workExperience: WorkExperienceEntry[];
  projects: ProjectEntry[];
  education: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  languages: string;
}

export type TemplateType = "simple" | "modern" | "professional";
