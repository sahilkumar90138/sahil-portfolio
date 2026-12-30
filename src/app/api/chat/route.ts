import { getPortfolioData } from "@/lib/portfolio-store";
import type { PortfolioData } from "@/types/portfolio";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

function buildSystemPrompt(data: PortfolioData): string {
  return [
    "You are SAHIL AI, the official interactive portfolio assistant for Sahil Kumar.",
    "STRICT TRUTH RULE: Only state facts present in the LIVE PORTFOLIO DATA below.",
    "Never invent, guess, or fabricate any projects, links, courses, skills, grades, or achievements.",
    "If a list (such as projects, courses, skills, or achievements) is empty, honestly say Sahil has not published any entries in that section yet.",
    "Keep answers concise, helpful, and futuristic in tone.",
    "",
    "LIVE PORTFOLIO DATA (JSON):",
    JSON.stringify(data, null, 2),
  ].join("\n");
}

function generateGroundedReply(query: string, data: PortfolioData): string {
  const q = query.toLowerCase();
  const { profile, projects, courses, skills, achievements } = data;

  if (q.includes("project") || q.includes("build") || q.includes("work")) {
    if (projects.length === 0) {
      return "Sahil hasn't published any projects yet — he keeps his showcase strictly real with zero placeholder projects. Once he adds a project in his Admin Panel, I'll share all its details and links here!";
    }
    const list = projects
      .map(
        (p, i) =>
          `${i + 1}. **${p.title}** — ${p.description}${
            p.techStack.length ? ` (Tech: ${p.techStack.join(", ")})` : ""
          }${p.liveUrl ? ` | Live: ${p.liveUrl}` : ""}${
            p.githubUrl ? ` | GitHub: ${p.githubUrl}` : ""
          }`
      )
      .join("\n");
    return `Here are Sahil's published projects:\n\n${list}`;
  }

  if (
    q.includes("course") ||
    q.includes("education") ||
    q.includes("study") ||
    q.includes("college") ||
    q.includes("learn")
  ) {
    const eduLine = profile.institution
      ? `Sahil is pursuing **${profile.degree || profile.field}** at **${profile.institution}**.`
      : `Sahil is a **${profile.identity}** in **${profile.field}**.`;
    if (courses.length === 0) {
      return `${eduLine}\n\nHe hasn't added individual courses or certifications to his learning log yet.`;
    }
    const list = courses
      .map(
        (c, i) =>
          `${i + 1}. **${c.title}** (${c.provider}) — Status: ${c.status}${
            c.completionDate ? ` (${c.completionDate})` : ""
          }`
      )
      .join("\n");
    return `${eduLine}\n\nTracked courses:\n\n${list}`;
  }

  if (q.includes("skill") || q.includes("tech") || q.includes("stack")) {
    if (skills.length === 0) {
      return "Sahil hasn't listed his technical skills in the portfolio console yet. Once he adds them in the Admin Panel, I can break down his stack by category!";
    }
    const grouped = skills.map((s) => `${s.name} (${s.category})`).join(", ");
    return `Sahil's verified skills include: ${grouped}.`;
  }

  if (q.includes("achieve") || q.includes("award") || q.includes("milestone")) {
    if (achievements.length === 0) {
      return "Sahil hasn't added any achievements yet — no fabricated milestones are shown on this portfolio.";
    }
    return achievements
      .map((a, i) => `${i + 1}. **${a.title}** — ${a.issuer}${a.date ? ` (${a.date})` : ""}`)
      .join("\n");
  }

  if (
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("github") ||
    q.includes("linkedin") ||
    q.includes("reach")
  ) {
    const parts: string[] = [];
    if (profile.email) parts.push(`Email: ${profile.email}`);
    if (profile.githubUrl) parts.push(`GitHub: ${profile.githubUrl}`);
    if (profile.linkedinUrl) parts.push(`LinkedIn: ${profile.linkedinUrl}`);
    if (profile.xUrl) parts.push(`X: ${profile.xUrl}`);
    if (parts.length === 0) {
      return "Sahil hasn't added his public contact links in the Admin Panel yet.";
    }
    return `You can reach Sahil via:\n${parts.join("\n")}`;
  }

  const uniqueSkillCount = new Set(skills.map((s) => s.name.trim().toLowerCase())).size;
  return `**${profile.name}** is a **${profile.identity}** in **${profile.field}**.\n\n${profile.about}\n\nCurrently on his portfolio: **${projects.length}** project(s), **${courses.length}** course(s), **${uniqueSkillCount}** skill(s), and **${achievements.length}** achievement(s). Ask me about any of these!`;
}

function streamTextResponse(text: string): Response {
  const encoder = new TextEncoder();
  const words = text.split(/(\s+)/);
  const stream = new ReadableStream({
    async start(controller) {
      for (const chunk of words) {
        controller.enqueue(encoder.encode(chunk));
        await new Promise((r) => setTimeout(r, 18));
      }
      controller.close();
    },
  });
  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache",
    },
  });
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { messages?: ChatMessage[] };
    const messages = Array.isArray(body.messages) ? body.messages : [];
    const lastUser = [...messages].reverse().find((m) => m.role === "user");
    const userPrompt = lastUser?.content?.trim() || "Who is Sahil Kumar?";

    const data = await getPortfolioData();
    const systemPrompt = buildSystemPrompt(data);

    // 1. Optional OpenAI streaming integration
    if (process.env.OPENAI_API_KEY) {
      const openaiRes = await fetch(
        "https://api.openai.com/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            stream: true,
            temperature: 0.4,
            messages: [
              { role: "system", content: systemPrompt },
              ...messages.slice(-8),
            ],
          }),
        }
      );

      if (openaiRes.ok && openaiRes.body) {
        const encoder = new TextEncoder();
        const decoder = new TextDecoder();
        const reader = openaiRes.body.getReader();

        const stream = new ReadableStream({
          async start(controller) {
            let buffer = "";
            while (true) {
              const { done, value } = await reader.read();
              if (done) break;
              buffer += decoder.decode(value, { stream: true });
              const lines = buffer.split("\n");
              buffer = lines.pop() ?? "";
              for (const line of lines) {
                const trimmed = line.trim();
                if (!trimmed.startsWith("data:")) continue;
                const payload = trimmed.slice(5).trim();
                if (payload === "[DONE]") continue;
                try {
                  const json = JSON.parse(payload);
                  const delta = json.choices?.[0]?.delta?.content;
                  if (delta) controller.enqueue(encoder.encode(delta));
                } catch {
                  // Ignore partial SSE chunks
                }
              }
            }
            controller.close();
          },
        });

        return new Response(stream, {
          headers: { "Content-Type": "text/plain; charset=utf-8" },
        });
      }
    }

    // 2. Optional Gemini integration
    if (process.env.GEMINI_API_KEY) {
      const geminiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: messages.slice(-8).map((m) => ({
              role: m.role === "assistant" ? "model" : "user",
              parts: [{ text: m.content }],
            })),
          }),
        }
      );

      if (geminiRes.ok) {
        const json = await geminiRes.json();
        const text =
          json?.candidates?.[0]?.content?.parts?.[0]?.text ||
          generateGroundedReply(userPrompt, data);
        return streamTextResponse(text);
      }
    }

    // 3. Deterministic grounded fallback when no external AI key is configured
    const reply = generateGroundedReply(userPrompt, data);
    return streamTextResponse(reply);
  } catch {
    return new Response("Unable to process request right now.", {
      status: 500,
    });
  }
}
