export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
  featured?: boolean;
  createdAt: string;
}

export type CourseStatus = "Completed" | "In Progress" | "Planned";

export interface CourseItem {
  id: string;
  title: string;
  provider: string;
  status: CourseStatus;
  completionDate?: string;
  certificateUrl?: string;
  description?: string;
  skills: string[];
  createdAt: string;
}

export type SkillCategory =
  | "Frontend"
  | "Backend"
  | "3D & Motion"
  | "Core CS"
  | "Tools";

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  level: number; // 1-100
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  description?: string;
  url?: string;
}

export interface ProfileData {
  name: string;
  identity: string;
  field: string;
  tagline: string;
  about: string;
  institution: string;
  degree: string;
  location: string;
  email: string;
  whatsappUrl?: string;
  githubUrl: string;
  linkedinUrl: string;
  instagramUrl?: string;
  xUrl: string;
}

export interface PortfolioData {
  profile: ProfileData;
  projects: ProjectItem[];
  courses: CourseItem[];
  skills: SkillItem[];
  achievements: AchievementItem[];
  updatedAt: string;
}
