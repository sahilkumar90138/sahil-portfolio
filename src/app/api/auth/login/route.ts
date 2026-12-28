import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  clearFailedLoginAttempts,
  createSessionToken,
  getLoginLockoutStatus,
  isAdminAuthenticated,
  isAdminConfigured,
  recordFailedLoginAttempt,
  verifyAdminPassword,
  verifyFirebaseAdminToken,
} from "@/lib/auth";
import { isFirebaseAdminConfigured } from "@/lib/firebase-admin";

function getClientKey(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  const ip = forwarded ? forwarded.split(",")[0]?.trim() : "local-admin";
  return ip || "local-admin";
}

function formatAttemptsLeft(remaining: number): string {
  return remaining === 1
    ? "1 attempt remaining"
    : `${remaining} attempts remaining`;
}

export async function GET(req: Request) {
  const configured = isAdminConfigured();
  const firebaseConfigured = isFirebaseAdminConfigured();
  const authenticated = configured ? await isAdminAuthenticated() : false;
  const lockout = getLoginLockoutStatus(getClientKey(req));

  return NextResponse.json({
    configured,
    firebaseConfigured,
    authenticated,
    lockedUntil: lockout.lockedUntil,
  });
}

export async function POST(req: Request) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      {
        error:
          "Neither Firebase Admin nor ADMIN_PASSWORD is configured in .env.local.",
      },
      { status: 503 }
    );
  }

  const clientKey = getClientKey(req);
  const status = getLoginLockoutStatus(clientKey);
  if (status.locked) {
    return NextResponse.json(
      {
        error: "Too many failed attempts. Login locked for 5 hours.",
        lockedUntil: status.lockedUntil,
      },
      { status: 429 }
    );
  }

  try {
    const body = (await req.json()) as {
      idToken?: string;
      password?: string;
    };

    if (typeof body.idToken === "string" && body.idToken.trim()) {
      const verified = await verifyFirebaseAdminToken(body.idToken.trim());
      if (!verified.ok) {
        const next = recordFailedLoginAttempt(clientKey);
        return NextResponse.json(
          {
            error: next.locked
              ? "3 failed attempts. Login locked for 5 hours."
              : `${verified.error || "Invalid email or password."} (${formatAttemptsLeft(next.attemptsRemaining)})`,
            lockedUntil: next.lockedUntil,
          },
          { status: next.locked ? 429 : 401 }
        );
      }
    } else if (typeof body.password === "string" && body.password) {
      if (!verifyAdminPassword(body.password)) {
        const next = recordFailedLoginAttempt(clientKey);
        return NextResponse.json(
          {
            error: next.locked
              ? "3 failed attempts. Login locked for 5 hours."
              : `Invalid email or password. (${formatAttemptsLeft(next.attemptsRemaining)})`,
            lockedUntil: next.lockedUntil,
          },
          { status: next.locked ? 429 : 401 }
        );
      }
    } else {
      return NextResponse.json(
        { error: "Provide credentials to sign in." },
        { status: 400 }
      );
    }

    clearFailedLoginAttempts(clientKey);
    const token = createSessionToken();
    const res = NextResponse.json({ authenticated: true });
    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }
}
