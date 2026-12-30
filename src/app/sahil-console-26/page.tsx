"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import {
  getFirebaseClientAuth,
  isFirebaseClientConfigured,
} from "@/lib/firebase-client";
import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  ExternalLink,
  FolderGit2,
  ImagePlus,
  Layers,
  Lock,
  LogOut,
  Mail,
  Pencil,
  Plus,
  Shield,
  Trash2,
  User,
} from "lucide-react";
import type {
  CourseStatus,
  PortfolioData,
  SkillCategory,
} from "@/types/portfolio";

type AdminTab = "projects" | "courses" | "skills" | "profile";

export default function AdminPage() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [configured, setConfigured] = useState(true);
  const [firebaseServerReady, setFirebaseServerReady] = useState(false);
  const firebaseClientReady = isFirebaseClientConfigured();
  const [authenticated, setAuthenticated] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);
  const [lockedUntil, setLockedUntil] = useState(0);
  const [remainingSec, setRemainingSec] = useState(0);

  const [tab, setTab] = useState<AdminTab>("projects");
  const [data, setData] = useState<PortfolioData | null>(null);
  const [notice, setNotice] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string>("");

  // Project form
  const [pTitle, setPTitle] = useState("");
  const [pDesc, setPDesc] = useState("");
  const [pTech, setPTech] = useState("");
  const [pLive, setPLive] = useState("");
  const [pGithub, setPGithub] = useState("");
  const [pImage, setPImage] = useState("");
  const [pFeatured, setPFeatured] = useState(false);
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);

  // Course form
  const [cTitle, setCTitle] = useState("");
  const [cProvider, setCProvider] = useState("");
  const [cStatus, setCStatus] = useState<CourseStatus>("In Progress");
  const [cDate, setCDate] = useState("");
  const [cUrl, setCUrl] = useState("");
  const [cSkills, setCSkills] = useState("");
  const [cDesc, setCDesc] = useState("");
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);

  // Skill form
  const [sName, setSName] = useState("");
  const [sCat, setSCat] = useState<SkillCategory>("Frontend");
  const [sLevel, setSLevel] = useState(80);
  const [editingSkillId, setEditingSkillId] = useState<string | null>(null);

  // Achievement form
  const [aTitle, setATitle] = useState("");
  const [aIssuer, setAIssuer] = useState("");
  const [aDate, setADate] = useState("");
  const [aUrl, setAUrl] = useState("");
  const [aDesc, setADesc] = useState("");
  const [editingAchievementId, setEditingAchievementId] = useState<string | null>(null);

  const showNotice = (msg: string) => {
    setErrorMsg("");
    setNotice(msg);
    setTimeout(() => setNotice(""), 3500);
  };

  const showError = (msg: string) => {
    setNotice("");
    setErrorMsg(msg);
  };

  const loadPortfolio = useCallback(async () => {
    const res = await fetch("/api/portfolio", { cache: "no-store" });
    if (res.ok) {
      const json = (await res.json()) as PortfolioData;
      setData(json);
    }
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/auth/login", { cache: "no-store" });
        const json = (await res.json()) as {
          configured: boolean;
          firebaseConfigured: boolean;
          authenticated: boolean;
          lockedUntil?: number;
        };
        setConfigured(json.configured);
        setFirebaseServerReady(json.firebaseConfigured);
        setAuthenticated(json.authenticated);
        if (json.lockedUntil && json.lockedUntil > Date.now()) {
          setLockedUntil(json.lockedUntil);
        }
        if (json.authenticated) {
          await loadPortfolio();
        }
      } finally {
        setCheckingAuth(false);
      }
    })();
  }, [loadPortfolio]);

  useEffect(() => {
    if (!lockedUntil || lockedUntil <= Date.now()) {
      return;
    }
    const updateTimer = () => {
      const diff = Math.max(0, Math.ceil((lockedUntil - Date.now()) / 1000));
      setRemainingSec(diff);
      if (diff === 0) {
        setLockedUntil(0);
        setAuthError("");
      }
    };
    const initId = setTimeout(updateTimer, 0);
    const id = setInterval(updateTimer, 1000);
    return () => {
      clearTimeout(initId);
      clearInterval(id);
    };
  }, [lockedUntil]);

  const formatCountdown = (totalSec: number) => {
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    return [hrs, mins, secs]
      .map((n) => String(n).padStart(2, "0"))
      .join(":");
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (remainingSec > 0) return;
    setAuthError("");
    setLoggingIn(true);
    try {
      let payload: { idToken?: string; password?: string } = { password };

      if (firebaseClientReady && firebaseServerReady) {
        const fbAuth = getFirebaseClientAuth();
        if (!fbAuth) {
          setAuthError("Firebase client is not initialized.");
          return;
        }
        try {
          const cred = await signInWithEmailAndPassword(
            fbAuth,
            email.trim(),
            password
          );
          const idToken = await cred.user.getIdToken();
          payload = { idToken };
        } catch {
          // Send empty/invalid token check to server so 3-attempt lockout is enforced
          payload = { password: "__invalid_firebase_attempt__" };
        }
      }

      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as {
        authenticated?: boolean;
        error?: string;
        lockedUntil?: number;
      };
      if (!res.ok) {
        if (json.lockedUntil && json.lockedUntil > Date.now()) {
          setLockedUntil(json.lockedUntil);
        }
        setAuthError(json.error || "Login failed.");
        return;
      }
      setAuthenticated(true);
      setPassword("");
      await loadPortfolio();
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Authentication failed.";
      setAuthError(msg);
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    const fbAuth = getFirebaseClientAuth();
    if (fbAuth) {
      await signOut(fbAuth).catch(() => undefined);
    }
    await fetch("/api/auth/logout", { method: "POST" });
    setAuthenticated(false);
    setEmail("");
    setPassword("");
    setAuthError("");
    setData(null);
  };

  const compressImageToDataUrl = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Failed to read image."));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("Invalid image file."));
        img.onload = () => {
          const maxW = 900;
          const scale = img.width > maxW ? maxW / img.width : 1;
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            reject(new Error("Canvas not supported."));
            return;
          }
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/webp", 0.78));
        };
        img.src = String(reader.result);
      };
      reader.readAsDataURL(file);
    });

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    setErrorMsg("");
    try {
      const dataUrl = await compressImageToDataUrl(file);
      setPImage(dataUrl);
      showNotice("Project photo ready! Click Publish Project to save.");
    } catch {
      showError("Failed to process image. Try a smaller PNG/JPG/WebP.");
    } finally {
      setUploadingImage(false);
    }
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...(editingProjectId ? { id: editingProjectId } : {}),
      title: pTitle,
      description: pDesc,
      techStack: pTech
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      liveUrl: pLive,
      githubUrl: pGithub,
      imageUrl: pImage,
      featured: pFeatured,
    };
    const res = await fetch("/api/projects", {
      method: editingProjectId ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok) {
      showError(json.error || "Could not save project.");
      return;
    }
    setData(editingProjectId ? json : json.portfolio);
    setEditingProjectId(null);
    setPTitle("");
    setPDesc("");
    setPTech("");
    setPLive("");
    setPGithub("");
    setPImage("");
    setPFeatured(false);
    showNotice(
      editingProjectId
        ? "Project updated!"
        : "Project published to portfolio!"
    );
  };

  const startEditProject = (p: PortfolioData["projects"][number]) => {
    setEditingProjectId(p.id);
    setPTitle(p.title);
    setPDesc(p.description);
    setPTech(p.techStack.join(", "));
    setPLive(p.liveUrl || "");
    setPGithub(p.githubUrl || "");
    setPImage(p.imageUrl || "");
    setPFeatured(Boolean(p.featured));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeleteProject = async (id: string) => {
    const res = await fetch(`/api/projects?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setData(await res.json());
      showNotice("Project removed.");
    }
  };

  const handleAddCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...(editingCourseId ? { id: editingCourseId } : {}),
      title: cTitle,
      provider: cProvider,
      status: cStatus,
      completionDate: cDate,
      certificateUrl: cUrl,
      description: cDesc,
      skills: cSkills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    };
    const res = await fetch("/api/courses", {
      method: editingCourseId ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok) {
      showError(json.error || "Could not save course.");
      return;
    }
    setData(editingCourseId ? json : json.portfolio);
    setEditingCourseId(null);
    setCTitle("");
    setCProvider("");
    setCStatus("In Progress");
    setCDate("");
    setCUrl("");
    setCSkills("");
    setCDesc("");
    showNotice(
      editingCourseId ? "Course updated!" : "Course added to portfolio!"
    );
  };

  const startEditCourse = (c: PortfolioData["courses"][number]) => {
    setEditingCourseId(c.id);
    setCTitle(c.title);
    setCProvider(c.provider);
    setCStatus(c.status);
    setCDate(c.completionDate || "");
    setCUrl(c.certificateUrl || "");
    setCSkills(c.skills.join(", "));
    setCDesc(c.description || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeleteCourse = async (id: string) => {
    const res = await fetch(`/api/courses?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setData(await res.json());
      showNotice("Course removed.");
    }
  };

  const handleAddSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/skills", {
      method: editingSkillId ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...(editingSkillId ? { id: editingSkillId } : {}),
        name: sName,
        category: sCat,
        level: sLevel,
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      showError(json.error || "Could not save skill.");
      return;
    }
    setData(editingSkillId ? json : json.portfolio);
    setEditingSkillId(null);
    setSName("");
    setSLevel(80);
    showNotice(editingSkillId ? "Skill updated!" : "Skill added.");
  };

  const startEditSkill = (s: PortfolioData["skills"][number]) => {
    setEditingSkillId(s.id);
    setSName(s.name);
    setSCat(s.category);
    setSLevel(s.level);
  };

  const handleDeleteSkill = async (id: string) => {
    const res = await fetch(`/api/skills?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setData(await res.json());
      showNotice("Skill removed.");
    }
  };

  const handleAddAchievement = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/achievements", {
      method: editingAchievementId ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...(editingAchievementId ? { id: editingAchievementId } : {}),
        title: aTitle,
        issuer: aIssuer,
        date: aDate,
        url: aUrl,
        description: aDesc,
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      showError(json.error || "Could not save achievement.");
      return;
    }
    setData(editingAchievementId ? json : json.portfolio);
    setEditingAchievementId(null);
    setATitle("");
    setAIssuer("");
    setADate("");
    setAUrl("");
    setADesc("");
    showNotice(
      editingAchievementId ? "Achievement updated!" : "Achievement added."
    );
  };

  const startEditAchievement = (a: PortfolioData["achievements"][number]) => {
    setEditingAchievementId(a.id);
    setATitle(a.title);
    setAIssuer(a.issuer);
    setADate(a.date || "");
    setAUrl(a.url || "");
    setADesc(a.description || "");
  };

  const handleDeleteAchievement = async (id: string) => {
    const res = await fetch(`/api/achievements?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setData(await res.json());
      showNotice("Achievement removed.");
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!data) return;
    const res = await fetch("/api/portfolio", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data.profile),
    });
    if (!res.ok) {
      showError("Failed to update profile.");
      return;
    }
    setData(await res.json());
    showNotice("Profile & contact details saved!");
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-[#0b0d12]">
        <div className="w-full max-w-md glass-panel rounded-3xl p-8 space-y-5 animate-pulse">
          <div className="flex justify-between">
            <div className="h-6 w-32 rounded-full bg-[#e5dfd5]" />
            <div className="h-6 w-20 rounded-full bg-[#e5dfd5]" />
          </div>
          <div className="h-8 w-48 rounded-2xl bg-[#e5dfd5]" />
          <div className="h-4 w-full rounded-full bg-[#1a202e]" />
          <div className="space-y-3 pt-2">
            <div className="h-12 w-full rounded-2xl bg-[#e5dfd5]" />
            <div className="h-12 w-full rounded-2xl bg-[#e5dfd5]" />
          </div>
          <div className="h-12 w-full rounded-full bg-[#dfd8cc]" />
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-[#0b0d12]">
        <div className="w-full max-w-md glass-panel rounded-3xl p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#e07a5f]/10 px-3 py-1 text-xs font-medium text-[#e07a5f]">
              <Shield className="h-3.5 w-3.5" />
              Portfolio Console
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#1a202e] px-3 py-1 text-xs font-medium text-[#9ca3af] hover:text-[#f4f4f6]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Portfolio
            </Link>
          </div>

          <h1 className="font-display text-2xl font-bold text-[#f4f4f6]">
            Admin Login
          </h1>
          <p className="mt-1.5 text-sm text-[#9ca3af]">
            Sign in to manage your projects, courses, skills, and profile.
          </p>

          {!configured && (
            <div className="mt-4 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-800">
              Admin authentication is not configured yet.
            </div>
          )}

          {remainingSec > 0 && (
            <div className="mt-4 rounded-2xl border border-rose-500/40 bg-rose-500/15 p-3.5 text-center">
              <p className="text-xs font-mono-tech uppercase tracking-wider text-rose-300">
                Too many failed attempts · Locked
              </p>
              <p className="mt-1 font-display text-2xl font-bold text-white">
                {formatCountdown(remainingSec)}
              </p>
            </div>
          )}

          {authError && remainingSec === 0 && (
            <div className="mt-4 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-300">
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} autoComplete="off" className="mt-6 space-y-4">
            {firebaseClientReady && firebaseServerReady && (
              <div>
                <label
                  htmlFor="admin-email"
                  className="block text-xs font-mono-tech uppercase tracking-wider text-[#9ca3af] mb-2"
                >
                  Email
                </label>
                <div className="relative">
                  <Mail className="h-4 w-4 text-[#9ca3af] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="admin-email"
                    type="email"
                    name="admin_email_nocache"
                    autoComplete="off"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full rounded-2xl bg-[#1a202e] border border-white/12 pl-10 pr-4 py-3 text-sm text-[#f4f4f6] placeholder:text-[#9ca3af]/60 focus:outline-none focus:border-[#e07a5f]"
                  />
                </div>
              </div>
            )}

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-mono-tech uppercase tracking-wider text-[#9ca3af] mb-2"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="h-4 w-4 text-[#9ca3af] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  name="admin_password_nocache"
                  autoComplete="new-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full rounded-2xl bg-[#1a202e] border border-white/12 pl-10 pr-11 py-3 text-sm text-[#f4f4f6] placeholder:text-[#9ca3af]/60 focus:outline-none focus:border-[#e07a5f]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9ca3af] hover:text-[#f4f4f6] transition-colors cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loggingIn || !configured || remainingSec > 0}
              className="w-full rounded-full bg-[#f4f4f6] py-3.5 text-sm font-medium text-[#0b0d12] hover:bg-[#e07a5f] hover:text-white disabled:opacity-50 transition-colors cursor-pointer"
            >
              {remainingSec > 0
                ? `Locked (${formatCountdown(remainingSec)})`
                : loggingIn
                  ? "Signing in..."
                  : "Unlock Admin Console"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b0d12] text-[#f4f4f6] pb-20">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0b0d12]/85 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#f4f4f6] text-[#0b0d12]">
              <Shield className="h-4 w-4" />
            </div>
            <div>
              <h1 className="font-display text-lg font-bold text-[#f4f4f6]">
                SAHIL VISHWAS — Admin Console
              </h1>
              <p className="text-xs font-mono-tech text-[#9ca3af]">
                Manage projects, photos, courses &amp; profile
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#f4f4f6] px-4 py-2 text-xs font-medium text-[#0b0d12] hover:bg-[#e07a5f] transition-colors"
            >
              View Portfolio
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#1a202e] px-4 py-2 text-xs font-medium text-[#f4f4f6] hover:border-rose-400 hover:text-rose-700 transition-colors cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8">
        {notice && (
          <div className="mb-6 flex items-center gap-2 rounded-2xl border border-[#38bdf8]/30 bg-[#38bdf8]/10 px-4 py-3 text-sm text-[#38bdf8]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {notice}
          </div>
        )}
        {errorMsg && (
          <div className="mb-6 rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-700">
            {errorMsg}
          </div>
        )}

        <div className="inline-flex flex-wrap gap-1.5 rounded-2xl bg-[#1a202e] p-1.5 mb-8">
          {[
            { id: "projects", label: "Projects & Photos", icon: FolderGit2 },
            { id: "courses", label: "Courses & Learning", icon: BookOpen },
            { id: "skills", label: "Skills & Achievements", icon: Layers },
            { id: "profile", label: "Profile & Contact", icon: User },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as AdminTab)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? "bg-[#f4f4f6] text-[#0b0d12] shadow-sm"
                    : "text-[#9ca3af] hover:text-[#f4f4f6]"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: PROJECTS */}
        {tab === "projects" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleAddProject}
              className="lg:col-span-5 glass-panel rounded-3xl p-6 space-y-4 self-start"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-xl font-bold text-[#f4f4f6] flex items-center gap-2">
                  <Plus className="h-5 w-5 text-[#e07a5f]" />
                  {editingProjectId ? "Edit Project" : "Add New Project"}
                </h2>
                {editingProjectId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProjectId(null);
                      setPTitle("");
                      setPDesc("");
                      setPTech("");
                      setPLive("");
                      setPGithub("");
                      setPImage("");
                      setPFeatured(false);
                    }}
                    className="text-xs font-mono-tech text-[#9ca3af] hover:text-[#f4f4f6] cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>

              <div>
                <label className="block text-xs font-mono-tech text-[#9ca3af] mb-1.5">
                  Project Title *
                </label>
                <input
                  type="text"
                  required
                  value={pTitle}
                  onChange={(e) => setPTitle(e.target.value)}
                  placeholder="e.g. Neural Notes App"
                  className="w-full rounded-xl bg-[#1a202e] border border-white/12 px-3.5 py-2.5 text-sm text-[#f4f4f6] focus:outline-none focus:border-[#e07a5f]"
                />
              </div>

              <div>
                <label className="block text-xs font-mono-tech text-[#9ca3af] mb-1.5">
                  Description *
                </label>
                <textarea
                  required
                  rows={3}
                  value={pDesc}
                  onChange={(e) => setPDesc(e.target.value)}
                  placeholder="What problem does it solve and what did you build?"
                  className="w-full rounded-xl bg-[#1a202e] border border-white/12 px-3.5 py-2.5 text-sm text-[#f4f4f6] focus:outline-none focus:border-[#e07a5f]"
                />
              </div>

              <div>
                <label className="block text-xs font-mono-tech text-[#9ca3af] mb-1.5">
                  Project Photo (Upload or Paste URL)
                </label>
                <div className="flex items-center gap-2">
                  <label className="inline-flex items-center gap-2 rounded-xl border border-[#e07a5f]/30 bg-[#e07a5f]/10 px-3.5 py-2.5 text-xs font-mono-tech text-[#e07a5f] hover:bg-cyan-400/20 cursor-pointer shrink-0">
                    <ImagePlus className="h-4 w-4" />
                    {uploadingImage ? "Uploading..." : "Upload Photo"}
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/gif"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                  <input
                    type="text"
                    value={pImage}
                    onChange={(e) => setPImage(e.target.value)}
                    placeholder="/uploads/... or https://..."
                    className="w-full rounded-xl bg-[#1a202e] border border-white/12 px-3 py-2.5 text-xs text-[#f4f4f6] focus:outline-none focus:border-[#e07a5f]"
                  />
                </div>
                {pImage && (
                  <div className="mt-2 rounded-xl overflow-hidden border border-white/12 h-32 bg-[#1a202e]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={pImage}
                      alt="Preview"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono-tech text-[#9ca3af] mb-1.5">
                    Live Link
                  </label>
                  <input
                    type="url"
                    value={pLive}
                    onChange={(e) => setPLive(e.target.value)}
                    placeholder="https://..."
                    className="w-full rounded-xl bg-[#1a202e] border border-white/12 px-3 py-2.5 text-xs text-[#f4f4f6] focus:outline-none focus:border-[#e07a5f]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono-tech text-[#9ca3af] mb-1.5">
                    GitHub Link
                  </label>
                  <input
                    type="url"
                    value={pGithub}
                    onChange={(e) => setPGithub(e.target.value)}
                    placeholder="https://github.com/..."
                    className="w-full rounded-xl bg-[#1a202e] border border-white/12 px-3 py-2.5 text-xs text-[#f4f4f6] focus:outline-none focus:border-[#e07a5f]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono-tech text-[#9ca3af] mb-1.5">
                  Tech Stack (comma separated)
                </label>
                <input
                  type="text"
                  value={pTech}
                  onChange={(e) => setPTech(e.target.value)}
                  placeholder="Next.js, TypeScript, Tailwind CSS"
                  className="w-full rounded-xl bg-[#1a202e] border border-white/12 px-3.5 py-2.5 text-sm text-[#f4f4f6] focus:outline-none focus:border-[#e07a5f]"
                />
              </div>

              <label className="flex items-center gap-2 text-xs font-mono-tech text-[#cbd5e1] cursor-pointer">
                <input
                  type="checkbox"
                  checked={pFeatured}
                  onChange={(e) => setPFeatured(e.target.checked)}
                  className="rounded border-white/20"
                />
                Mark as Featured Project
              </label>

              <button
                type="submit"
                className="w-full rounded-xl bg-[#f4f4f6] py-3.5 text-sm font-medium text-[#0b0d12] hover:bg-[#e07a5f] hover:text-white transition-all cursor-pointer"
              >
                {editingProjectId ? "Update Project" : "Publish Project"}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-display text-xl font-bold text-[#f4f4f6]">
                Published Projects ({data?.projects.length ?? 0})
              </h2>
              {!data || data.projects.length === 0 ? (
                <div className="glass-card rounded-3xl p-8 text-center text-sm text-[#9ca3af]">
                  No projects added yet. Use the form on the left to add your
                  first real project!
                </div>
              ) : (
                data.projects.map((p) => (
                  <div
                    key={p.id}
                    className="glass-card rounded-2xl p-4 flex flex-col sm:flex-row gap-4 items-start"
                  >
                    {p.imageUrl && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={p.imageUrl}
                        alt={p.title}
                        className="h-24 w-full sm:w-36 rounded-xl object-cover border border-white/12 shrink-0"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-lg font-bold text-[#f4f4f6]">
                          {p.title}
                        </h3>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => startEditProject(p)}
                            aria-label={`Edit ${p.title}`}
                            className="rounded-lg p-1.5 text-[#38bdf8] hover:bg-[#38bdf8]/15 cursor-pointer"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteProject(p.id)}
                            aria-label={`Delete ${p.title}`}
                            className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-500/10 cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      <p className="mt-1 text-xs text-[#cbd5e1] line-clamp-2">
                        {p.description}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2 text-[11px] font-mono-tech text-[#e07a5f]">
                        {p.liveUrl && (
                          <a
                            href={p.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline"
                          >
                            Live Link ↗
                          </a>
                        )}
                        {p.githubUrl && (
                          <a
                            href={p.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline text-[#cbd5e1]"
                          >
                            GitHub ↗
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 2: COURSES */}
        {tab === "courses" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleAddCourse}
              className="lg:col-span-5 glass-panel rounded-3xl p-6 space-y-4 self-start"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-xl font-bold text-[#f4f4f6] flex items-center gap-2">
                  <Plus className="h-5 w-5 text-[#e07a5f]" />
                  {editingCourseId
                    ? "Edit Course"
                    : "Add Course / Certification"}
                </h2>
                {editingCourseId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingCourseId(null);
                      setCTitle("");
                      setCProvider("");
                      setCStatus("In Progress");
                      setCDate("");
                      setCUrl("");
                      setCSkills("");
                      setCDesc("");
                    }}
                    className="text-xs font-mono-tech text-[#9ca3af] hover:text-[#f4f4f6] cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>

              <div>
                <label className="block text-xs font-mono-tech text-[#9ca3af] mb-1.5">
                  Course Title *
                </label>
                <input
                  type="text"
                  required
                  value={cTitle}
                  onChange={(e) => setCTitle(e.target.value)}
                  placeholder="e.g. Data Structures & Algorithms"
                  className="w-full rounded-xl bg-[#1a202e] border border-white/12 px-3.5 py-2.5 text-sm text-[#f4f4f6] focus:outline-none focus:border-[#e07a5f]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono-tech text-[#9ca3af] mb-1.5">
                    Platform / Provider *
                  </label>
                  <input
                    type="text"
                    required
                    value={cProvider}
                    onChange={(e) => setCProvider(e.target.value)}
                    placeholder="e.g. NPTEL, Coursera, University"
                    className="w-full rounded-xl bg-[#1a202e] border border-white/12 px-3 py-2.5 text-xs text-[#f4f4f6] focus:outline-none focus:border-[#e07a5f]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono-tech text-[#9ca3af] mb-1.5">
                    Status
                  </label>
                  <select
                    value={cStatus}
                    onChange={(e) => setCStatus(e.target.value as CourseStatus)}
                    className="w-full rounded-xl bg-[#1a202e] border border-white/12 px-3 py-2.5 text-xs text-[#f4f4f6] focus:outline-none focus:border-[#e07a5f]"
                  >
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="Planned">Planned</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono-tech text-[#9ca3af] mb-1.5">
                    Date / Semester
                  </label>
                  <input
                    type="text"
                    value={cDate}
                    onChange={(e) => setCDate(e.target.value)}
                    placeholder="e.g. Dec 2026"
                    className="w-full rounded-xl bg-[#1a202e] border border-white/12 px-3 py-2.5 text-xs text-[#f4f4f6] focus:outline-none focus:border-[#e07a5f]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono-tech text-[#9ca3af] mb-1.5">
                    Certificate / Course URL
                  </label>
                  <input
                    type="url"
                    value={cUrl}
                    onChange={(e) => setCUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full rounded-xl bg-[#1a202e] border border-white/12 px-3 py-2.5 text-xs text-[#f4f4f6] focus:outline-none focus:border-[#e07a5f]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono-tech text-[#9ca3af] mb-1.5">
                  Topics / Skills (comma separated)
                </label>
                <input
                  type="text"
                  value={cSkills}
                  onChange={(e) => setCSkills(e.target.value)}
                  placeholder="C++, Trees, Dynamic Programming"
                  className="w-full rounded-xl bg-[#1a202e] border border-white/12 px-3.5 py-2.5 text-sm text-[#f4f4f6] focus:outline-none focus:border-[#e07a5f]"
                />
              </div>

              <div>
                <label className="block text-xs font-mono-tech text-[#9ca3af] mb-1.5">
                  Notes / Description
                </label>
                <textarea
                  rows={2}
                  value={cDesc}
                  onChange={(e) => setCDesc(e.target.value)}
                  placeholder="Key takeaways from this course"
                  className="w-full rounded-xl bg-[#1a202e] border border-white/12 px-3.5 py-2.5 text-sm text-[#f4f4f6] focus:outline-none focus:border-[#e07a5f]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-[#f4f4f6] py-3.5 text-sm font-medium text-[#0b0d12] hover:bg-[#e07a5f] hover:text-white transition-all cursor-pointer"
              >
                {editingCourseId ? "Update Course" : "Add Course"}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-display text-xl font-bold text-[#f4f4f6]">
                Tracked Courses ({data?.courses.length ?? 0})
              </h2>
              {!data || data.courses.length === 0 ? (
                <div className="glass-card rounded-3xl p-8 text-center text-sm text-[#9ca3af]">
                  No courses added yet. Add your university coursework, online
                  courses, or certifications here.
                </div>
              ) : (
                data.courses.map((c) => (
                  <div
                    key={c.id}
                    className="glass-card rounded-2xl p-4 flex items-start justify-between gap-4"
                  >
                    <div>
                      <p className="text-xs font-mono-tech text-[#e07a5f]">
                        {c.provider} · {c.status}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-bold text-[#f4f4f6]">
                        {c.title}
                      </h3>
                      {c.description && (
                        <p className="mt-1 text-xs text-[#cbd5e1]">
                          {c.description}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => startEditCourse(c)}
                        aria-label={`Edit ${c.title}`}
                        className="rounded-lg p-1.5 text-[#38bdf8] hover:bg-[#38bdf8]/15 cursor-pointer"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteCourse(c.id)}
                        aria-label={`Delete ${c.title}`}
                        className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-500/10 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 3: SKILLS & ACHIEVEMENTS */}
        {tab === "skills" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="glass-panel rounded-3xl p-6 space-y-5">
              <h2 className="font-display text-xl font-bold text-[#f4f4f6] flex items-center gap-2">
                <Layers className="h-5 w-5 text-[#e07a5f]" />
                Skills
              </h2>
              <form onSubmit={handleAddSkill} className="space-y-3">
                <input
                  type="text"
                  required
                  value={sName}
                  onChange={(e) => setSName(e.target.value)}
                  placeholder="Skill name (e.g. TypeScript, React, Python)"
                  className="w-full rounded-xl bg-[#1a202e] border border-white/12 px-3.5 py-2.5 text-sm text-[#f4f4f6]"
                />
                <div className="grid grid-cols-2 gap-3">
                  <select
                    value={sCat}
                    onChange={(e) => setSCat(e.target.value as SkillCategory)}
                    className="rounded-xl bg-[#1a202e] border border-white/12 px-3 py-2.5 text-xs text-[#f4f4f6]"
                  >
                    <option value="Frontend">Frontend</option>
                    <option value="Backend">Backend</option>
                    <option value="3D & Motion">3D &amp; Motion</option>
                    <option value="Core CS">Core CS</option>
                    <option value="Tools">Tools</option>
                  </select>
                  <input
                    type="number"
                    min={10}
                    max={100}
                    value={sLevel}
                    onChange={(e) => setSLevel(Number(e.target.value))}
                    className="rounded-xl bg-[#1a202e] border border-white/12 px-3 py-2.5 text-xs text-[#f4f4f6]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#f4f4f6] py-2.5 text-xs font-medium uppercase tracking-wider text-[#0b0d12] hover:bg-[#e07a5f] hover:text-white cursor-pointer"
                >
                  {editingSkillId ? "Update Skill" : "Add Skill"}
                </button>
              </form>

              <div className="space-y-2 pt-3 border-t border-white/12">
                {data?.skills.map((s) => (
                  <div
                    key={s.id}
                    className="flex items-center justify-between rounded-xl bg-[#1a202e]/70 px-3.5 py-2 text-xs"
                  >
                    <span>
                      <strong className="text-[#f4f4f6]">{s.name}</strong>{" "}
                      <span className="text-[#9ca3af]">
                        ({s.category} · {s.level}%)
                      </span>
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => startEditSkill(s)}
                        aria-label={`Edit ${s.name}`}
                        className="text-[#38bdf8] hover:text-white cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteSkill(s.id)}
                        aria-label={`Delete ${s.name}`}
                        className="text-rose-600 hover:text-rose-700 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-panel rounded-3xl p-6 space-y-5">
              <h2 className="font-display text-xl font-bold text-[#f4f4f6] flex items-center gap-2">
                <Award className="h-5 w-5 text-[#38bdf8]" />
                Achievements
              </h2>
              <form onSubmit={handleAddAchievement} className="space-y-3">
                <input
                  type="text"
                  required
                  value={aTitle}
                  onChange={(e) => setATitle(e.target.value)}
                  placeholder="Achievement title"
                  className="w-full rounded-xl bg-[#1a202e] border border-white/12 px-3.5 py-2.5 text-sm text-[#f4f4f6]"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={aIssuer}
                    onChange={(e) => setAIssuer(e.target.value)}
                    placeholder="Issuer / Event"
                    className="rounded-xl bg-[#1a202e] border border-white/12 px-3 py-2.5 text-xs text-[#f4f4f6]"
                  />
                  <input
                    type="text"
                    value={aDate}
                    onChange={(e) => setADate(e.target.value)}
                    placeholder="Date (e.g. Nov 2026)"
                    className="rounded-xl bg-[#1a202e] border border-white/12 px-3 py-2.5 text-xs text-[#f4f4f6]"
                  />
                </div>
                <input
                  type="url"
                  value={aUrl}
                  onChange={(e) => setAUrl(e.target.value)}
                  placeholder="Verification URL (optional)"
                  className="w-full rounded-xl bg-[#1a202e] border border-white/12 px-3.5 py-2.5 text-xs text-[#f4f4f6]"
                />
                <textarea
                  rows={2}
                  value={aDesc}
                  onChange={(e) => setADesc(e.target.value)}
                  placeholder="Short description"
                  className="w-full rounded-xl bg-[#1a202e] border border-white/12 px-3.5 py-2.5 text-xs text-[#f4f4f6]"
                />
                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#38bdf8] py-2.5 text-xs font-medium uppercase tracking-wider text-[#0b0d12] hover:bg-[#f4f4f6] cursor-pointer"
                >
                  {editingAchievementId
                    ? "Update Achievement"
                    : "Add Achievement"}
                </button>
              </form>

              <div className="space-y-2 pt-3 border-t border-white/12">
                {data?.achievements.map((a) => (
                  <div
                    key={a.id}
                    className="flex items-center justify-between rounded-xl bg-[#1a202e]/70 px-3.5 py-2 text-xs"
                  >
                    <span>
                      <strong className="text-[#f4f4f6]">{a.title}</strong>{" "}
                      <span className="text-[#9ca3af]">— {a.issuer}</span>
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => startEditAchievement(a)}
                        aria-label={`Edit ${a.title}`}
                        className="text-[#38bdf8] hover:text-white cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteAchievement(a.id)}
                        aria-label={`Delete ${a.title}`}
                        className="text-rose-600 hover:text-rose-700 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: PROFILE & CONTACT */}
        {tab === "profile" && data && (
          <form
            onSubmit={handleSaveProfile}
            className="glass-panel rounded-3xl p-6 sm:p-8 max-w-3xl space-y-4"
          >
            <h2 className="font-display text-xl font-bold text-[#f4f4f6]">
              Profile, Education &amp; Contact Links
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono-tech text-[#9ca3af] mb-1">
                  College / University
                </label>
                <input
                  type="text"
                  value={data.profile.institution}
                  onChange={(e) =>
                    setData({
                      ...data,
                      profile: { ...data.profile, institution: e.target.value },
                    })
                  }
                  placeholder="Your college or university"
                  className="w-full rounded-xl bg-[#1a202e] border border-white/12 px-3.5 py-2.5 text-sm text-[#f4f4f6]"
                />
              </div>
              <div>
                <label className="block text-xs font-mono-tech text-[#9ca3af] mb-1">
                  Degree / Program
                </label>
                <input
                  type="text"
                  value={data.profile.degree}
                  onChange={(e) =>
                    setData({
                      ...data,
                      profile: { ...data.profile, degree: e.target.value },
                    })
                  }
                  className="w-full rounded-xl bg-[#1a202e] border border-white/12 px-3.5 py-2.5 text-sm text-[#f4f4f6]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono-tech text-[#9ca3af] mb-1">
                Hero Tagline
              </label>
              <input
                type="text"
                value={data.profile.tagline}
                onChange={(e) =>
                  setData({
                    ...data,
                    profile: { ...data.profile, tagline: e.target.value },
                  })
                }
                className="w-full rounded-xl bg-[#1a202e] border border-white/12 px-3.5 py-2.5 text-sm text-[#f4f4f6]"
              />
            </div>

            <div>
              <label className="block text-xs font-mono-tech text-[#9ca3af] mb-1">
                About Me
              </label>
              <textarea
                rows={3}
                value={data.profile.about}
                onChange={(e) =>
                  setData({
                    ...data,
                    profile: { ...data.profile, about: e.target.value },
                  })
                }
                className="w-full rounded-xl bg-[#1a202e] border border-white/12 px-3.5 py-2.5 text-sm text-[#f4f4f6]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono-tech text-[#9ca3af] mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={data.profile.email}
                  onChange={(e) =>
                    setData({
                      ...data,
                      profile: { ...data.profile, email: e.target.value },
                    })
                  }
                  placeholder="you@example.com"
                  className="w-full rounded-xl bg-[#1a202e] border border-white/12 px-3.5 py-2.5 text-sm text-[#f4f4f6]"
                />
              </div>
              <div>
                <label className="block text-xs font-mono-tech text-[#9ca3af] mb-1">
                  Location
                </label>
                <input
                  type="text"
                  value={data.profile.location}
                  onChange={(e) =>
                    setData({
                      ...data,
                      profile: { ...data.profile, location: e.target.value },
                    })
                  }
                  placeholder="City, Country"
                  className="w-full rounded-xl bg-[#1a202e] border border-white/12 px-3.5 py-2.5 text-sm text-[#f4f4f6]"
                />
              </div>
              <div>
                <label className="block text-xs font-mono-tech text-[#9ca3af] mb-1">
                  GitHub URL
                </label>
                <input
                  type="url"
                  value={data.profile.githubUrl}
                  onChange={(e) =>
                    setData({
                      ...data,
                      profile: { ...data.profile, githubUrl: e.target.value },
                    })
                  }
                  placeholder="https://github.com/..."
                  className="w-full rounded-xl bg-[#1a202e] border border-white/12 px-3.5 py-2.5 text-sm text-[#f4f4f6]"
                />
              </div>
              <div>
                <label className="block text-xs font-mono-tech text-[#9ca3af] mb-1">
                  LinkedIn URL
                </label>
                <input
                  type="url"
                  value={data.profile.linkedinUrl}
                  onChange={(e) =>
                    setData({
                      ...data,
                      profile: { ...data.profile, linkedinUrl: e.target.value },
                    })
                  }
                  placeholder="https://linkedin.com/in/..."
                  className="w-full rounded-xl bg-[#1a202e] border border-white/12 px-3.5 py-2.5 text-sm text-[#f4f4f6]"
                />
              </div>
              <div>
                <label className="block text-xs font-mono-tech text-[#9ca3af] mb-1">
                  WhatsApp Link
                </label>
                <input
                  type="url"
                  value={data.profile.whatsappUrl || ""}
                  onChange={(e) =>
                    setData({
                      ...data,
                      profile: { ...data.profile, whatsappUrl: e.target.value },
                    })
                  }
                  placeholder="https://wa.me/91XXXXXXXXXX"
                  className="w-full rounded-xl bg-[#1a202e] border border-white/12 px-3.5 py-2.5 text-sm text-[#f4f4f6]"
                />
              </div>
              <div>
                <label className="block text-xs font-mono-tech text-[#9ca3af] mb-1">
                  Instagram URL
                </label>
                <input
                  type="url"
                  value={data.profile.instagramUrl || ""}
                  onChange={(e) =>
                    setData({
                      ...data,
                      profile: {
                        ...data.profile,
                        instagramUrl: e.target.value,
                      },
                    })
                  }
                  placeholder="https://instagram.com/..."
                  className="w-full rounded-xl bg-[#1a202e] border border-white/12 px-3.5 py-2.5 text-sm text-[#f4f4f6]"
                />
              </div>
              <div>
                <label className="block text-xs font-mono-tech text-[#9ca3af] mb-1">
                  X / Twitter URL
                </label>
                <input
                  type="url"
                  value={data.profile.xUrl || ""}
                  onChange={(e) =>
                    setData({
                      ...data,
                      profile: {
                        ...data.profile,
                        xUrl: e.target.value,
                      },
                    })
                  }
                  placeholder="https://x.com/..."
                  className="w-full rounded-xl bg-[#1a202e] border border-white/12 px-3.5 py-2.5 text-sm text-[#f4f4f6]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="rounded-xl bg-[#f4f4f6] px-6 py-3.5 text-sm font-medium text-[#0b0d12] hover:bg-[#e07a5f] hover:brightness-110 transition-all cursor-pointer"
            >
              Save Profile Changes
            </button>
          </form>
        )}
      </main>
    </div>
  );
}
