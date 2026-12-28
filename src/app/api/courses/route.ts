import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  addCourse,
  deleteCourse,
  getPortfolioData,
  updateCourse,
} from "@/lib/portfolio-store";
import type { CourseStatus } from "@/types/portfolio";

const VALID_STATUSES: CourseStatus[] = ["Completed", "In Progress", "Planned"];

export async function GET() {
  const data = await getPortfolioData();
  return NextResponse.json({ courses: data.courses });
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      title?: string;
      provider?: string;
      status?: CourseStatus;
      completionDate?: string;
      certificateUrl?: string;
      description?: string;
      skills?: string[];
    };

    if (!body.title?.trim() || !body.provider?.trim()) {
      return NextResponse.json(
        { error: "Course title and provider/platform are required." },
        { status: 400 }
      );
    }

    const status = VALID_STATUSES.includes(body.status as CourseStatus)
      ? (body.status as CourseStatus)
      : "In Progress";

    const result = await addCourse({
      title: body.title,
      provider: body.provider,
      status,
      completionDate: body.completionDate,
      certificateUrl: body.certificateUrl,
      description: body.description,
      skills: Array.isArray(body.skills) ? body.skills : [],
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
      provider?: string;
      status?: CourseStatus;
      completionDate?: string;
      certificateUrl?: string;
      description?: string;
      skills?: string[];
    };

    if (!body.id) {
      return NextResponse.json({ error: "Course id required." }, { status: 400 });
    }

    const { id, ...patch } = body;
    const updated = await updateCourse(id, patch);
    if (!updated) {
      return NextResponse.json({ error: "Course not found." }, { status: 404 });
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
    return NextResponse.json({ error: "Course id required." }, { status: 400 });
  }

  const updated = await deleteCourse(id);
  if (!updated) {
    return NextResponse.json({ error: "Course not found." }, { status: 404 });
  }
  return NextResponse.json(updated);
}
