import { ensureSeededAreas } from "@/db/seed";
import { AdminPortal } from "@/components/admin-portal";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const areas = await ensureSeededAreas();
  const activeAreas = areas.filter((a) => a.isActive);

  return <AdminPortal areas={activeAreas} />;
}
