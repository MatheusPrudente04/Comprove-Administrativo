import { notFound } from "next/navigation";
import { desc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { areaAccessLogs } from "@/db/schema";
import { ensureSeededAreas } from "@/db/seed";
import { AreaDetailView } from "@/components/area-detail-view";

export const dynamic = "force-dynamic";

interface AreaPageProps {
  params: Promise<{ slug: string }>;
}

export default async function AreaPage({ params }: AreaPageProps) {
  const { slug } = await params;
  const allAreas = await ensureSeededAreas();

  const area = allAreas.find((a) => a.slug === slug);
  if (!area) {
    notFound();
  }

  const [{ total }] = await db
    .select({ total: sql<number>`count(*)::int` })
    .from(areaAccessLogs)
    .where(eq(areaAccessLogs.areaSlug, slug));

  const recentLogs = await db
    .select()
    .from(areaAccessLogs)
    .where(eq(areaAccessLogs.areaSlug, slug))
    .orderBy(desc(areaAccessLogs.accessedAt))
    .limit(6);

  const otherAreas = allAreas.filter((a) => a.slug !== slug && a.isActive);

  return (
    <AreaDetailView
      area={area}
      otherAreas={otherAreas}
      accessCount={total ?? 0}
      recentLogs={recentLogs}
    />
  );
}
