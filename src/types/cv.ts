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

  // Optional information
  dateOfBirth?: string;
  nationality?: string;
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

  employmentType?: string;
  achievements?: string[];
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

  grade?: string;
  activities?: string;
}

export interface CVSkill {
  id: string;
  category: string;
  items: string;

  level?: string;
}

export interface CVProject {
  id: string;
  name: string;
  role: string;
  url: string;
  startDate: string;
  endDate: string;
  description: string;

  technologies?: string[];
  teamSize?: number;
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

  expiryDate?: string;
  credentialId?: string;
}

export interface CVAchievement {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
}

export interface CVVolunteer {
  id: string;
  organization: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface CVPublication {
  id: string;
  title: string;
  publisher: string;
  publishDate: string;
  url: string;
  description: string;
}

export interface CVReference {
  id: string;
  name: string;
  position: string;
  company: string;
  email: string;
  phone: string;
}

export interface CVInterest {
  id: string;
  name: string;
}

export type CVSectionType =
  | "summary"
  | "experience"
  | "education"
  | "skills"
  | "projects"
  | "languages"
  | "certifications"
  | "achievements"
  | "volunteerExperiences"
  | "publications"
  | "references"
  | "interests";

export interface CVSection {
  id: string;
  type: CVSectionType;
  title: string;
  visible: boolean;
  order: number;
}

export interface CVSettings {
  templateId: string;
  accentColor: string;
  fontFamily: string;
  language: "vi" | "en";
  theme?: CVTheme;
}

export interface CVData {
  id: string;
  schemaVersion: 3;
  updatedAt: string;

  personalInfo: CVPersonalInfo;

  experiences: CVExperience[];
  educations: CVEducation[];
  skills: CVSkill[];
  projects: CVProject[];
  languages: CVLanguage[];
  certifications: CVCertification[];

  // Additional sections
  achievements: CVAchievement[];
  volunteerExperiences: CVVolunteer[];
  publications: CVPublication[];
  references: CVReference[];
  interests: CVInterest[];

  // Section visibility and ordering
  sections: CVSection[];

  settings: CVSettings;
}

export interface CVThemeColors {
  accent: string;
  sidebar: string;
  background: string;
  text: string;
  heading: string;
  muted: string;
  subtitle: string;
}

export interface CVTheme {
  paletteId: string;
  colors: CVThemeColors;
}
