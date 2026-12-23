import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { adminAreas, areaAccessLogs } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { slug?: string };
    const slug = body.slug?.trim();

    if (!slug) {
      return NextResponse.json(
        { error: "Slug da área é obrigatório." },
        { status: 400 }
      );
    }

    const [area] = await db
      .select()
      .from(adminAreas)
      .where(eq(adminAreas.slug, slug))
      .limit(1);

    if (!area) {
      return NextResponse.json(
        { error: "Área não encontrada." },
        { status: 404 }
      );
    }

    const [inserted] = await db
      .insert(areaAccessLogs)
      .values({
        areaSlug: area.slug,
        areaName: area.name,
      })
      .returning();

    return NextResponse.json({ log: inserted }, { status: 201 });
  } catch (error) {
    console.error("Failed to record area access:", error);
    return NextResponse.json(
      { error: "Erro ao registrar acesso." },
      { status: 500 }
    );
  }
}
