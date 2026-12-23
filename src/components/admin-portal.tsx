"use client";

import React, { useMemo, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { Card3DList, type CardData } from "@/components/ui/animated-3d-card";
import { PortalHeader } from "@/components/portal-header";
import { ComproveLogo } from "@/components/comprove-logo";
import type { AdminArea } from "@/db/schema";

interface AdminPortalProps {
  areas: AdminArea[];
}

export function AdminPortal({ areas }: AdminPortalProps) {
  const router = useRouter();
  const [navigatingSlug, setNavigatingSlug] = useState<string | null>(null);

  const handleAreaClick = useCallback(
    (area: AdminArea) => {
      setNavigatingSlug(area.slug);
      // Record navigation in PostgreSQL without blocking transition
      fetch("/api/areas/access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: area.slug }),
        keepalive: true,
      }).catch(() => {
        // Ignore non-critical telemetry errors
      });

      router.push(`/area/${area.slug}`);
    },
    [router]
  );

  const cards: CardData[] = useMemo(
    () =>
      areas.map((area) => ({
        id: area.slug,
        title: area.name,
        image: area.imagePath,
        theme: "emerald",
        loading: navigatingSlug === area.slug,
        onClick: () => handleAreaClick(area),
      })),
    [areas, navigatingSlug, handleAreaClick]
  );

  return (
    <AuroraBackground>
      <PortalHeader />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-16">
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center mb-8 sm:mb-10"
        >
          <div className="mb-4">
            <ComproveLogo size={90} glow />
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#05441b] dark:text-emerald-300 drop-shadow-sm">
            Acesso administrativo
          </h1>
          <p className="mt-2.5 text-sm sm:text-base font-medium text-[#1b5e30]/80 dark:text-emerald-100/75">
            Selecione a área que deseja acessar.
          </p>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl p-5 sm:p-8 border border-emerald-900/10 dark:border-emerald-400/15 bg-white/75 dark:bg-[#06180c]/75 backdrop-blur-xl shadow-[0_20px_60px_rgba(4,68,26,0.1)] dark:shadow-[0_24px_70px_rgba(0,0,0,0.6)] transition-colors duration-300"
        >
          <Card3DList
            cards={cards}
            columns={4}
            gap="md"
            size="sm"
            variant="premium"
            animated
            staggerDelay={0.04}
          />
        </motion.section>
      </main>
    </AuroraBackground>
  );
}
