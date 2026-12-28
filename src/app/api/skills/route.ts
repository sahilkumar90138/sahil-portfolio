import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { addSkill, deleteSkill, updateSkill } from "@/lib/portfolio-store";
import type { SkillCategory } from "@/types/portfolio";

const VALID_CATEGORIES: SkillCategory[] = [
  "Frontend",
  "Backend",
  "3D & Motion",
  "Core CS & Tools",
];

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      name?: string;
      category?: SkillCategory;
      level?: number;
    };

    if (!body.name?.trim()) {
      return NextResponse.json(
        { error: "Skill name is required." },
        { status: 400 }
      );
    }

    const category = VALID_CATEGORIES.includes(body.category as SkillCategory)
      ? (body.category as SkillCategory)
      : "Core CS & Tools";

    const result = await addSkill({
      name: body.name,
      category,
      level: body.level ?? 75,
    });

    return NextResponse.json(result, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}

export async function PATCH(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await req.json()) as {
      id?: string;
      name?: string;
      category?: SkillCategory;
      level?: number;
    };
    if (!body.id) {
      return NextResponse.json({ error: "Skill id required." }, { status: 400 });
    }
    const { id, ...patch } = body;
    const updated = await updateSkill(id, patch);
    if (!updated) {
      return NextResponse.json({ error: "Skill not found." }, { status: 404 });
    }
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}

export async function DELETE(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Skill id required." }, { status: 400 });
  }

  const updated = await deleteSkill(id);
  if (!updated) {
    return NextResponse.json({ error: "Skill not found." }, { status: 404 });
  }
  return NextResponse.json(updated);
}
