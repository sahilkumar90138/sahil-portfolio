import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  addAchievement,
  deleteAchievement,
  updateAchievement,
} from "@/lib/portfolio-store";

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      title?: string;
      issuer?: string;
      date?: string;
      description?: string;
      url?: string;
    };

    if (!body.title?.trim() || !body.issuer?.trim()) {
      return NextResponse.json(
        { error: "Achievement title and issuer are required." },
        { status: 400 }
      );
    }

    const result = await addAchievement({
      title: body.title,
      issuer: body.issuer,
      date: body.date,
      description: body.description,
      url: body.url,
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
      title?: string;
      issuer?: string;
      date?: string;
      description?: string;
      url?: string;
    };
    if (!body.id) {
      return NextResponse.json(
        { error: "Achievement id required." },
        { status: 400 }
      );
    }
    const { id, ...patch } = body;
    const updated = await updateAchievement(id, patch);
    if (!updated) {
      return NextResponse.json(
        { error: "Achievement not found." },
        { status: 404 }
      );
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
    return NextResponse.json(
      { error: "Achievement id required." },
      { status: 400 }
    );
  }

  const updated = await deleteAchievement(id);
  if (!updated) {
    return NextResponse.json(
      { error: "Achievement not found." },
      { status: 404 }
    );
  }
  return NextResponse.json(updated);
}
