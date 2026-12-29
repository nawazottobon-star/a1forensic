import {
  addArticle,
  deleteArticle,
  getArticles,
  updateArticle,
} from "@/lib/store";
import {
  isAuthorizedAdmin,
  jsonWithCors,
  optionsCors,
} from "@/lib/api-auth";
import type { BlogArticle } from "@/lib/types";

export function OPTIONS() {
  return optionsCors();
}

export async function GET() {
  const articles = await getArticles();
  return jsonWithCors({ articles });
}

export async function POST(request: Request) {
  if (!isAuthorizedAdmin(request)) {
    return jsonWithCors({ error: "Unauthorized" }, 401);
  }
  try {
    const body = (await request.json()) as Partial<BlogArticle>;
    if (!body.title || !body.summary || !body.driveId) {
      return jsonWithCors(
        { error: "title, summary, and driveId are required." },
        400
      );
    }

    const article: BlogArticle = {
      id: body.id || `post-${Date.now()}`,
      title: body.title,
      category: body.category || "Digital Forensics",
      author: body.author || "A1 Forensics",
      date:
        body.date ||
        new Date().toLocaleDateString("en-US", {
          month: "short",
          year: "numeric",
        }),
      readTime: body.readTime || "Read-only PDF",
      driveId: body.driveId,
      summary: body.summary,
    };

    const created = await addArticle(article);
    return jsonWithCors({ ok: true, article: created }, 201);
  } catch {
    return jsonWithCors({ error: "Invalid request payload." }, 400);
  }
}

export async function PUT(request: Request) {
  if (!isAuthorizedAdmin(request)) {
    return jsonWithCors({ error: "Unauthorized" }, 401);
  }
  try {
    const body = (await request.json()) as Partial<BlogArticle> & {
      id?: string;
      read_time?: string;
      drive_id?: string;
    };
    if (!body.id) {
      return jsonWithCors({ error: "id is required." }, 400);
    }
    const updated = await updateArticle(body.id, body);
    if (!updated) {
      return jsonWithCors({ error: "Article not found." }, 404);
    }
    return jsonWithCors({ ok: true, article: updated });
  } catch {
    return jsonWithCors({ error: "Invalid request payload." }, 400);
  }
}

export async function DELETE(request: Request) {
  if (!isAuthorizedAdmin(request)) {
    return jsonWithCors({ error: "Unauthorized" }, 401);
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return jsonWithCors({ error: "id query parameter is required." }, 400);
  }
  const articles = await deleteArticle(id);
  return jsonWithCors({ ok: true, articles });
}
