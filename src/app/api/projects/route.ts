import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  addProject,
  deleteProject,
  getPortfolioData,
  updateProject,
} from "@/lib/portfolio-store";

export async function GET() {
  const data = await getPortfolioData();
  return NextResponse.json({ projects: data.projects });
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      title?: string;
      description?: string;
      techStack?: string[];
      liveUrl?: string;
      githubUrl?: string;
      imageUrl?: string;
      featured?: boolean;
    };

    if (!body.title?.trim() || !body.description?.trim()) {
      return NextResponse.json(
        { error: "Project title and description are required." },
        { status: 400 }
      );
    }

    const result = await addProject({
      title: body.title,
      description: body.description,
      techStack: Array.isArray(body.techStack) ? body.techStack : [],
      liveUrl: body.liveUrl,
      githubUrl: body.githubUrl,
      imageUrl: body.imageUrl,
      featured: body.featured,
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
      description?: string;
      techStack?: string[];
      liveUrl?: string;
      githubUrl?: string;
      imageUrl?: string;
      featured?: boolean;
    };

    if (!body.id) {
      return NextResponse.json({ error: "Project id required." }, { status: 400 });
    }

    const { id, ...patch } = body;
    const updated = await updateProject(id, patch);
    if (!updated) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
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
    return NextResponse.json({ error: "Project id required." }, { status: 400 });
  }

  const updated = await deleteProject(id);
  if (!updated) {
    return NextResponse.json({ error: "Project not found." }, { status: 404 });
  }
  return NextResponse.json(updated);
}
