import crypto from "crypto";
import { cookies } from "next/headers";
import { isFirebaseAdminConfigured } from "@/lib/firebase-admin";

export const ADMIN_COOKIE_NAME = "sahil_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

function getSessionSecret(): string {
  const configured = process.env.ADMIN_SESSION_SECRET;
  if (configured && configured.length >= 16) return configured;
  const fallbackBase =
    process.env.FIREBASE_PRIVATE_KEY || process.env.ADMIN_PASSWORD || "local";
  return crypto
    .createHash("sha256")
    .update(`sahil-portfolio-secret:${fallbackBase}`)
    .digest("hex");
}

export function isAdminConfigured(): boolean {
  return (
    isFirebaseAdminConfigured() ||
    Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.trim())
  );
}

export async function verifyFirebaseAdminToken(idToken: string): Promise<{
  ok: boolean;
  email?: string;
  error?: string;
}> {
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!apiKey) {
    return { ok: false, error: "Firebase API key is not configured." };
  }

  try {
    const res = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken }),
      }
    );

    if (!res.ok) {
      return { ok: false, error: "Invalid or expired Firebase ID token." };
    }

    const data = (await res.json()) as {
      users?: Array<{ email?: string }>;
    };
    const userEmail = data.users?.[0]?.email?.trim().toLowerCase();
    if (!userEmail) {
      return { ok: false, error: "Unable to verify Firebase user email." };
    }

    const allowedEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    if (allowedEmail && userEmail !== allowedEmail) {
      return {
        ok: false,
        error: "This Firebase account is not authorized as Admin.",
      };
    }

    return { ok: true, email: userEmail };
  } catch {
    return { ok: false, error: "Failed to verify Firebase ID token." };
  }
}

export function verifyAdminPassword(candidate: string): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return false;
  const a = Buffer.from(candidate);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function createSessionToken(): string {
  const exp = Date.now() + SESSION_TTL_MS;
  const nonce = crypto.randomBytes(16).toString("hex");
  const payload = `${exp}.${nonce}`;
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("hex");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token?: string): boolean {
  if (!token || !isAdminConfigured()) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [expStr, nonce, sig] = parts;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || Date.now() > exp || !nonce || !sig) {
    return false;
  }
  const payload = `${expStr}.${nonce}`;
  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("hex");
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

const MAX_FAILED_ATTEMPTS = 3;
const LOCKOUT_DURATION_MS = 5 * 60 * 60 * 1000; // 5 hours

interface LockoutRecord {
  attempts: number;
  lockedUntil: number;
}

const globalForLockout = globalThis as unknown as {
  __adminLockout?: Map<string, LockoutRecord>;
};

function getLockoutMap(): Map<string, LockoutRecord> {
  if (!globalForLockout.__adminLockout) {
    globalForLockout.__adminLockout = new Map();
  }
  return globalForLockout.__adminLockout;
}

export function getLoginLockoutStatus(key: string): {
  locked: boolean;
  lockedUntil: number;
  attemptsRemaining: number;
} {
  const map = getLockoutMap();
  const rec = map.get(key);
  if (!rec) {
    return { locked: false, lockedUntil: 0, attemptsRemaining: MAX_FAILED_ATTEMPTS };
  }
  if (rec.lockedUntil > Date.now()) {
    return { locked: true, lockedUntil: rec.lockedUntil, attemptsRemaining: 0 };
  }
  if (rec.lockedUntil > 0 && rec.lockedUntil <= Date.now()) {
    map.delete(key);
    return { locked: false, lockedUntil: 0, attemptsRemaining: MAX_FAILED_ATTEMPTS };
  }
  return {
    locked: false,
    lockedUntil: 0,
    attemptsRemaining: Math.max(0, MAX_FAILED_ATTEMPTS - rec.attempts),
  };
}

export function recordFailedLoginAttempt(key: string): {
  locked: boolean;
  lockedUntil: number;
  attemptsRemaining: number;
} {
  const map = getLockoutMap();
  const current = map.get(key);
  const attempts = (current?.attempts ?? 0) + 1;

  if (attempts >= MAX_FAILED_ATTEMPTS) {
    const lockedUntil = Date.now() + LOCKOUT_DURATION_MS;
    map.set(key, { attempts, lockedUntil });
    return { locked: true, lockedUntil, attemptsRemaining: 0 };
  }

  map.set(key, { attempts, lockedUntil: 0 });
  return {
    locked: false,
    lockedUntil: 0,
    attemptsRemaining: MAX_FAILED_ATTEMPTS - attempts,
  };
}

export function clearFailedLoginAttempts(key: string): void {
  getLockoutMap().delete(key);
}
