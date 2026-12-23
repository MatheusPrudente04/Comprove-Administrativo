"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Home, ArrowLeft } from "lucide-react";
import { ComproveLogo } from "@/components/comprove-logo";

export function PortalHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isHome) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 w-full border-b border-emerald-900/10 dark:border-emerald-400/15 bg-white/80 dark:bg-[#05140a]/80 backdrop-blur-xl shadow-[0_4px_24px_rgba(3,58,20,0.06)] dark:shadow-[0_6px_28px_rgba(0,0,0,0.45)] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        <Link
          href="/"
          onClick={handleHomeClick}
          className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-xl py-1 pr-2"
        >
          <ComproveLogo size={38} />
          <div className="flex flex-col">
            <span className="text-base sm:text-lg font-bold tracking-[0.06em] text-[#04471b] dark:text-emerald-300 group-hover:text-[#0d8536] dark:group-hover:text-emerald-200 transition-colors">
              COMPROVE
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-2.5 sm:gap-3.5">
          <Link href="/" onClick={handleHomeClick}>
            <motion.div
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
              className="group relative overflow-hidden inline-flex items-center gap-2.5 h-10 sm:h-11 px-4 sm:px-5 rounded-full font-semibold text-sm text-white bg-gradient-to-r from-[#04471b] via-[#0b7b31] to-[#16a34a] border border-emerald-300/40 shadow-[0_6px_20px_rgba(8,112,43,0.35)] hover:shadow-[0_10px_28px_rgba(34,197,94,0.5)] transition-shadow duration-300 cursor-pointer"
            >
              {/* Animated light sweep */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer-sweep"
              />

              {/* Subtle pulsing aura dot */}
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-200 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-100" />
              </span>

              <motion.span
                className="relative z-10 flex items-center"
                animate={{ x: isHome ? 0 : [0, -2, 0] }}
                transition={{
                  duration: 1.8,
                  repeat: isHome ? 0 : Infinity,
                  ease: "easeInOut",
                }}
              >
                {isHome ? (
                  <Home className="w-4 h-4 text-emerald-100 group-hover:scale-110 transition-transform" />
                ) : (
                  <ArrowLeft className="w-4 h-4 text-emerald-100 group-hover:-translate-x-0.5 transition-transform" />
                )}
              </motion.span>

              <span className="relative z-10 tracking-wide whitespace-nowrap">
                Página Inicial
              </span>
            </motion.div>
          </Link>
        </div>
      </div>
    </motion.header>
  );
}
