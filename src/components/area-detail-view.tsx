"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  CheckCircle2,
  Clock,
  ExternalLink,
  Layers,
} from "lucide-react";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { PortalHeader } from "@/components/portal-header";
import type { AdminArea, AreaAccessLog } from "@/db/schema";

interface AreaDetailViewProps {
  area: AdminArea;
  otherAreas: AdminArea[];
  accessCount: number;
  recentLogs: AreaAccessLog[];
}

export function AreaDetailView({
  area,
  otherAreas,
  accessCount,
  recentLogs,
}: AreaDetailViewProps) {
  return (
    <AuroraBackground>
      <PortalHeader />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-16 space-y-8">
        {/* Hero Banner Card for Selected Area */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border border-emerald-900/15 dark:border-emerald-400/20 shadow-[0_24px_60px_rgba(4,68,26,0.18)] dark:shadow-[0_24px_70px_rgba(0,0,0,0.65)]"
        >
          <div className="relative h-64 sm:h-72 w-full">
            <img
              src={area.imagePath}
              alt={area.name}
              className="h-full w-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(2,28,11,0.28) 0%, rgba(3,48,19,0.68) 55%, rgba(2,24,10,0.94) 100%)",
              }}
            />

            <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8 text-white">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/25 border border-emerald-300/35 backdrop-blur-md text-emerald-100">
                  <span className="h-2 w-2 rounded-full bg-emerald-300 animate-pulse" />
                  Módulo Administrativo Ativo
                </span>

                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-black/30 border border-white/15 backdrop-blur-md text-emerald-100">
                  <Activity className="w-3.5 h-3.5 text-emerald-300" />
                  {accessCount} {accessCount === 1 ? "acesso" : "acessos"}
                </span>
              </div>

              <div>
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight drop-shadow-md">
                  {area.name}
                </h1>
                <p className="mt-2 max-w-2xl text-sm sm:text-base text-emerald-100/90">
                  {area.subtitle}
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Operational Status & Recent Access Logs */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-2 rounded-3xl p-6 sm:p-7 border border-emerald-900/10 dark:border-emerald-400/15 bg-white/80 dark:bg-[#06180c]/80 backdrop-blur-xl shadow-lg space-y-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[#05441b] dark:text-emerald-200 flex items-center gap-2">
                <Layers className="w-5 h-5 text-[#0d8536] dark:text-emerald-400" />
                Visão Geral — {area.name}
              </h2>
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                COMPROVE ERP
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl p-4 bg-emerald-50/80 dark:bg-emerald-950/60 border border-emerald-800/10 dark:border-emerald-400/15">
                <p className="text-xs font-medium text-emerald-800/75 dark:text-emerald-300/75">
                  Status do Sistema
                </p>
                <p className="mt-1.5 flex items-center gap-1.5 text-base font-bold text-[#054a1c] dark:text-emerald-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  Operacional
                </p>
              </div>

              <div className="rounded-2xl p-4 bg-emerald-50/80 dark:bg-emerald-950/60 border border-emerald-800/10 dark:border-emerald-400/15">
                <p className="text-xs font-medium text-emerald-800/75 dark:text-emerald-300/75">
                  Acessos Registrados
                </p>
                <p className="mt-1.5 text-base font-bold text-[#054a1c] dark:text-emerald-200">
                  {accessCount}
                </p>
              </div>

              <div className="rounded-2xl p-4 bg-emerald-50/80 dark:bg-emerald-950/60 border border-emerald-800/10 dark:border-emerald-400/15">
                <p className="text-xs font-medium text-emerald-800/75 dark:text-emerald-300/75">
                  Código da Área
                </p>
                <p className="mt-1.5 text-base font-bold uppercase text-[#054a1c] dark:text-emerald-200">
                  #{String(area.sortOrder).padStart(2, "0")}
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#05441b] dark:text-emerald-200 mb-3 flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                Histórico Recente de Acessos
              </h3>

              {recentLogs.length === 0 ? (
                <p className="text-sm text-emerald-900/65 dark:text-emerald-200/60 py-3">
                  Nenhum acesso anterior registrado neste módulo.
                </p>
              ) : (
                <ul className="divide-y divide-emerald-900/10 dark:divide-emerald-400/10">
                  {recentLogs.map((log) => (
                    <li
                      key={log.id}
                      className="py-2.5 flex items-center justify-between text-sm"
                    >
                      <span className="font-medium text-[#064a1d] dark:text-emerald-100">
                        Acesso ao módulo {log.areaName}
                      </span>
                      <span className="text-xs text-emerald-800/70 dark:text-emerald-300/70">
                        {new Date(log.accessedAt).toLocaleString("pt-BR", {
                          dateStyle: "short",
                          timeStyle: "short",
                        })}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.section>

          {/* Quick Jump to Other Areas */}
          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="rounded-3xl p-6 border border-emerald-900/10 dark:border-emerald-400/15 bg-white/80 dark:bg-[#06180c]/80 backdrop-blur-xl shadow-lg"
          >
            <h2 className="text-base font-semibold text-[#05441b] dark:text-emerald-200 mb-4">
              Outras Áreas
            </h2>
            <div className="grid grid-cols-1 gap-2">
              {otherAreas.slice(0, 7).map((item) => (
                <Link
                  key={item.slug}
                  href={`/area/${item.slug}`}
                  className="group flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-emerald-900/10 dark:border-emerald-400/10 bg-emerald-50/50 dark:bg-emerald-950/40 hover:bg-emerald-100/80 dark:hover:bg-emerald-900/60 hover:border-emerald-500/40 transition-all text-sm font-medium text-[#064a1d] dark:text-emerald-100"
                >
                  <span>{item.name}</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-300 transition-all" />
                </Link>
              ))}
            </div>
          </motion.aside>
        </div>
      </main>
    </AuroraBackground>
  );
}
