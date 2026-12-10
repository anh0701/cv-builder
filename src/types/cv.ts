export interface CVPersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  address: string;
  website: string;
  linkedIn: string;
  avatar: string;
  summary: string;
}

export interface CVExperience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  description: string;
}

export interface CVEducation {
  id: string;
  school: string;
  degree: string;
  fieldOfStudy: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface CVSkill {
  id: string;
  category: string;
  items: string;
}

export interface CVProject {
  id: string;
  name: string;
  role: string;
  url: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface CVLanguage {
  id: string;
  name: string;
  level: string;
}

export interface CVCertification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  url: string;
}

export interface CVSettings {
  templateId: string;
  accentColor: string;
  fontFamily: string;
  language: "vi" | "en";
}

export interface CVData {
  id: string;
  schemaVersion: 1;
  updatedAt: string;

  personalInfo: CVPersonalInfo;
  experiences: CVExperience[];
  educations: CVEducation[];
  skills: CVSkill[];
  projects: CVProject[];
  languages: CVLanguage[];
  certifications: CVCertification[];

  settings: CVSettings;
}
