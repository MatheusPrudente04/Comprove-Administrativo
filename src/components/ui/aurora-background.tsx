"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface AuroraBackgroundProps {
  children?: React.ReactNode;
  className?: string;
}

export const AuroraBackground = ({
  children,
  className,
}: AuroraBackgroundProps) => (
  <div
    className={cn(
      "relative isolate min-h-screen w-full bg-[#fbfcfa] text-[#143520]",
      className
    )}
  >
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="aurora-sky">
        <div className="aurora-wave aurora-wave-top" />
        <div className="aurora-wave aurora-wave-bottom" />
        <div className="aurora-wave aurora-wave-full" />
        <div className="aurora-glow aurora-glow-top" />
        <div className="aurora-glow aurora-glow-bottom" />
        <div className="aurora-veil" />
      </div>
    </div>
    <div className="relative z-10 flex min-h-screen flex-col">{children}</div>
  </div>
);
