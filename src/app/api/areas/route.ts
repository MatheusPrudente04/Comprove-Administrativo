import { NextResponse } from "next/server";
import { desc, sql } from "drizzle-orm";
import { db } from "@/db";
import { areaAccessLogs } from "@/db/schema";
import { ensureSeededAreas } from "@/db/seed";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const areas = await ensureSeededAreas();

    const counts = await db
      .select({
        areaSlug: areaAccessLogs.areaSlug,
        total: sql<number>`count(*)::int`,
      })
      .from(areaAccessLogs)
      .groupBy(areaAccessLogs.areaSlug);

    const recentLogs = await db
      .select()
      .from(areaAccessLogs)
      .orderBy(desc(areaAccessLogs.accessedAt))
      .limit(10);

    const countMap = new Map(counts.map((c) => [c.areaSlug, c.total]));

    const enriched = areas
      .filter((a) => a.isActive)
      .map((area) => ({
        ...area,
        accessCount: countMap.get(area.slug) ?? 0,
      }));

    return NextResponse.json({
      areas: enriched,
      recentLogs,
    });
  } catch (error) {
    console.error("Failed to load areas:", error);
    return NextResponse.json(
      { error: "Erro ao carregar as áreas administrativas." },
      { status: 500 }
    );
  }
}
