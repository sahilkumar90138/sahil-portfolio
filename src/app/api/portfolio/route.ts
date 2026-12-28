import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getPortfolioData, updateProfile } from "@/lib/portfolio-store";
import type { ProfileData } from "@/types/portfolio";

export async function GET() {
  const data = await getPortfolioData();
  return NextResponse.json(data);
}

export async function PATCH(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const patch = (await req.json()) as Partial<ProfileData>;
    const updated = await updateProfile(patch);
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}
