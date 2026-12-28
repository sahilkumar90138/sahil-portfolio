import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";
import { getFirebaseAdminDb } from "@/lib/firebase-admin";
import type {
  AchievementItem,
  CourseItem,
  PortfolioData,
  ProfileData,
  ProjectItem,
  SkillItem,
} from "@/types/portfolio";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "portfolio.json");
const FIRESTORE_COLLECTION = "portfolio";
const FIRESTORE_DOC_ID = "main";

const DEFAULT_PORTFOLIO: PortfolioData = {
  profile: {
    name: "SAHIL VISHWAS",
    identity: "Student & Aspiring Developer",
    field: "Computer Science & Engineering",
    tagline:
      "CS undergrad building fast web apps, interactive 3D interfaces, and clean backend systems.",
    about:
      "I'm Sahil Vishwas, a Computer Science & Engineering student who enjoys turning complex ideas into fast, reliable software. Most of my time goes into full-stack web development, 3D browser experiences, and sharpening core CS fundamentals.",
    institution: "",
    degree: "Computer Science & Engineering",
    location: "",
    email: "",
    whatsappUrl: "",
    githubUrl: "",
    linkedinUrl: "",
    instagramUrl: "",
    xUrl: "",
  },
  projects: [],
  courses: [],
  skills: [],
  achievements: [],
  updatedAt: new Date().toISOString(),
};

/** Validates external HTTP(S) URLs, local /uploads/ paths, or base64 data:image URLs; returns empty string if invalid. */
export function sanitizeUrl(raw?: string): string {
  if (!raw) return "";
  const trimmed = raw.trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("/uploads/")) return trimmed;
  if (trimmed.startsWith("data:image/")) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString();
    }
  } catch {
    return "";
  }
  return "";
}

function normalizePortfolio(parsed: Partial<PortfolioData>): PortfolioData {
  return {
    profile: { ...DEFAULT_PORTFOLIO.profile, ...(parsed.profile ?? {}) },
    projects: Array.isArray(parsed.projects) ? parsed.projects : [],
    courses: Array.isArray(parsed.courses) ? parsed.courses : [],
    skills: Array.isArray(parsed.skills) ? parsed.skills : [],
    achievements: Array.isArray(parsed.achievements) ? parsed.achievements : [],
    updatedAt: parsed.updatedAt ?? new Date().toISOString(),
  };
}

async function ensureLocalDataFile(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(
      DATA_FILE,
      JSON.stringify(DEFAULT_PORTFOLIO, null, 2),
      "utf-8"
    );
  }
}

export async function getPortfolioData(): Promise<PortfolioData> {
  const db = getFirebaseAdminDb();
  if (db) {
    const snap = await db
      .collection(FIRESTORE_COLLECTION)
      .doc(FIRESTORE_DOC_ID)
      .get();
    if (snap.exists) {
      return normalizePortfolio(snap.data() as Partial<PortfolioData>);
    }
    // Seed Firestore with default portfolio on first run
    await db
      .collection(FIRESTORE_COLLECTION)
      .doc(FIRESTORE_DOC_ID)
      .set(DEFAULT_PORTFOLIO);
    return DEFAULT_PORTFOLIO;
  }

  await ensureLocalDataFile();
  const raw = await fs.readFile(DATA_FILE, "utf-8");
  const parsed = JSON.parse(raw) as Partial<PortfolioData>;
  return normalizePortfolio(parsed);
}

async function savePortfolioData(data: PortfolioData): Promise<PortfolioData> {
  const next: PortfolioData = {
    ...data,
    updatedAt: new Date().toISOString(),
  };

  const db = getFirebaseAdminDb();
  if (db) {
    await db
      .collection(FIRESTORE_COLLECTION)
      .doc(FIRESTORE_DOC_ID)
      .set(next);
    return next;
  }

  await ensureLocalDataFile();
  await fs.writeFile(DATA_FILE, JSON.stringify(next, null, 2), "utf-8");
  return next;
}

export async function updateProfile(
  patch: Partial<ProfileData>
): Promise<PortfolioData> {
  const data = await getPortfolioData();
  data.profile = {
    ...data.profile,
    ...patch,
    whatsappUrl:
      patch.whatsappUrl !== undefined
        ? sanitizeUrl(patch.whatsappUrl)
        : data.profile.whatsappUrl,
    githubUrl:
      patch.githubUrl !== undefined
        ? sanitizeUrl(patch.githubUrl)
        : data.profile.githubUrl,
    linkedinUrl:
      patch.linkedinUrl !== undefined
        ? sanitizeUrl(patch.linkedinUrl)
        : data.profile.linkedinUrl,
    instagramUrl:
      patch.instagramUrl !== undefined
        ? sanitizeUrl(patch.instagramUrl)
        : data.profile.instagramUrl,
    xUrl:
      patch.xUrl !== undefined ? sanitizeUrl(patch.xUrl) : data.profile.xUrl,
  };
  return savePortfolioData(data);
}

export async function addProject(
  input: Omit<ProjectItem, "id" | "createdAt">
): Promise<{ portfolio: PortfolioData; project: ProjectItem }> {
  const data = await getPortfolioData();
  const project: ProjectItem = {
    id: crypto.randomUUID(),
    title: input.title.trim(),
    description: input.description.trim(),
    techStack: input.techStack.map((t) => t.trim()).filter(Boolean),
    liveUrl: sanitizeUrl(input.liveUrl),
    githubUrl: sanitizeUrl(input.githubUrl),
    imageUrl: sanitizeUrl(input.imageUrl),
    featured: Boolean(input.featured),
    createdAt: new Date().toISOString(),
  };
  data.projects.unshift(project);
  const portfolio = await savePortfolioData(data);
  return { portfolio, project };
}

export async function updateProject(
  id: string,
  patch: Partial<Omit<ProjectItem, "id" | "createdAt">>
): Promise<PortfolioData | null> {
  const data = await getPortfolioData();
  const idx = data.projects.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  const current = data.projects[idx];
  data.projects[idx] = {
    ...current,
    ...patch,
    title: patch.title !== undefined ? patch.title.trim() : current.title,
    description:
      patch.description !== undefined
        ? patch.description.trim()
        : current.description,
    techStack:
      patch.techStack !== undefined
        ? patch.techStack.map((t) => t.trim()).filter(Boolean)
        : current.techStack,
    liveUrl:
      patch.liveUrl !== undefined ? sanitizeUrl(patch.liveUrl) : current.liveUrl,
    githubUrl:
      patch.githubUrl !== undefined
        ? sanitizeUrl(patch.githubUrl)
        : current.githubUrl,
    imageUrl:
      patch.imageUrl !== undefined
        ? sanitizeUrl(patch.imageUrl)
        : current.imageUrl,
  };
  return savePortfolioData(data);
}

export async function deleteProject(id: string): Promise<PortfolioData | null> {
  const data = await getPortfolioData();
  const before = data.projects.length;
  data.projects = data.projects.filter((p) => p.id !== id);
  if (data.projects.length === before) return null;
  return savePortfolioData(data);
}

export async function addCourse(
  input: Omit<CourseItem, "id" | "createdAt">
): Promise<{ portfolio: PortfolioData; course: CourseItem }> {
  const data = await getPortfolioData();
  const course: CourseItem = {
    id: crypto.randomUUID(),
    title: input.title.trim(),
    provider: input.provider.trim(),
    status: input.status,
    completionDate: input.completionDate?.trim() || "",
    certificateUrl: sanitizeUrl(input.certificateUrl),
    description: input.description?.trim() || "",
    skills: input.skills.map((s) => s.trim()).filter(Boolean),
    createdAt: new Date().toISOString(),
  };
  data.courses.unshift(course);
  const portfolio = await savePortfolioData(data);
  return { portfolio, course };
}

export async function updateCourse(
  id: string,
  patch: Partial<Omit<CourseItem, "id" | "createdAt">>
): Promise<PortfolioData | null> {
  const data = await getPortfolioData();
  const idx = data.courses.findIndex((c) => c.id === id);
  if (idx === -1) return null;
  const current = data.courses[idx];
  data.courses[idx] = {
    ...current,
    ...patch,
    title: patch.title !== undefined ? patch.title.trim() : current.title,
    provider:
      patch.provider !== undefined ? patch.provider.trim() : current.provider,
    certificateUrl:
      patch.certificateUrl !== undefined
        ? sanitizeUrl(patch.certificateUrl)
        : current.certificateUrl,
    skills:
      patch.skills !== undefined
        ? patch.skills.map((s) => s.trim()).filter(Boolean)
        : current.skills,
  };
  return savePortfolioData(data);
}

export async function deleteCourse(id: string): Promise<PortfolioData | null> {
  const data = await getPortfolioData();
  const before = data.courses.length;
  data.courses = data.courses.filter((c) => c.id !== id);
  if (data.courses.length === before) return null;
  return savePortfolioData(data);
}

export async function addSkill(
  input: Omit<SkillItem, "id">
): Promise<{ portfolio: PortfolioData; skill: SkillItem }> {
  const data = await getPortfolioData();
  const skill: SkillItem = {
    id: crypto.randomUUID(),
    name: input.name.trim(),
    category: input.category,
    level: Math.max(10, Math.min(100, Number(input.level) || 75)),
  };
  data.skills.push(skill);
  const portfolio = await savePortfolioData(data);
  return { portfolio, skill };
}

export async function updateSkill(
  id: string,
  patch: Partial<Omit<SkillItem, "id">>
): Promise<PortfolioData | null> {
  const data = await getPortfolioData();
  const idx = data.skills.findIndex((s) => s.id === id);
  if (idx === -1) return null;
  const current = data.skills[idx];
  data.skills[idx] = {
    ...current,
    ...patch,
    name: patch.name !== undefined ? patch.name.trim() : current.name,
    level:
      patch.level !== undefined
        ? Math.max(10, Math.min(100, Number(patch.level) || 75))
        : current.level,
  };
  return savePortfolioData(data);
}

export async function deleteSkill(id: string): Promise<PortfolioData | null> {
  const data = await getPortfolioData();
  const before = data.skills.length;
  data.skills = data.skills.filter((s) => s.id !== id);
  if (data.skills.length === before) return null;
  return savePortfolioData(data);
}

export async function addAchievement(
  input: Omit<AchievementItem, "id">
): Promise<{ portfolio: PortfolioData; achievement: AchievementItem }> {
  const data = await getPortfolioData();
  const achievement: AchievementItem = {
    id: crypto.randomUUID(),
    title: input.title.trim(),
    issuer: input.issuer.trim(),
    date: input.date?.trim() || "",
    description: input.description?.trim() || "",
    url: sanitizeUrl(input.url),
  };
  data.achievements.unshift(achievement);
  const portfolio = await savePortfolioData(data);
  return { portfolio, achievement };
}

export async function updateAchievement(
  id: string,
  patch: Partial<Omit<AchievementItem, "id">>
): Promise<PortfolioData | null> {
  const data = await getPortfolioData();
  const idx = data.achievements.findIndex((a) => a.id === id);
  if (idx === -1) return null;
  const current = data.achievements[idx];
  data.achievements[idx] = {
    ...current,
    ...patch,
    title: patch.title !== undefined ? patch.title.trim() : current.title,
    issuer: patch.issuer !== undefined ? patch.issuer.trim() : current.issuer,
    url: patch.url !== undefined ? sanitizeUrl(patch.url) : current.url,
  };
  return savePortfolioData(data);
}

export async function deleteAchievement(
  id: string
): Promise<PortfolioData | null> {
  const data = await getPortfolioData();
  const before = data.achievements.length;
  data.achievements = data.achievements.filter((a) => a.id !== id);
  if (data.achievements.length === before) return null;
  return savePortfolioData(data);
}
