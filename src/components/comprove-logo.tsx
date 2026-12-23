"use client";

import React, { useId } from "react";
import { cn } from "@/lib/utils";

interface ComproveLogoProps {
  size?: number;
  className?: string;
  glow?: boolean;
}

export function ComproveLogo({
  size = 40,
  className,
  glow = false,
}: ComproveLogoProps) {
  const uid = useId().replace(/:/g, "");
  const clipId = `comprove-clip-${uid}`;
  const bodyGradId = `comprove-body-${uid}`;
  const rimGradId = `comprove-rim-${uid}`;
  const sheenGradId = `comprove-sheen-${uid}`;
  const slotGlowId = `comprove-slot-${uid}`;
  const innerShadowId = `comprove-inner-${uid}`;

  // Outer circle center (100, 100), radius 92.
  // Horizontal slot from x=90 (rounded cap r=9) to x=196, centered at y=100 (y=91..109).
  // Built as a clean path so the cutout is genuinely transparent on any background!
  const logoShapePath =
    "M 191.5 91 A 92 92 0 1 0 191.5 109 L 97 109 A 9 9 0 0 1 97 91 Z";

  return (
    <div
      className={cn(
        "relative inline-flex items-center justify-center select-none shrink-0",
        className
      )}
      style={{ width: size, height: size }}
    >
      {glow && (
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full blur-xl opacity-45 dark:opacity-55 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(22,163,74,0.65) 0%, rgba(5,78,30,0.25) 60%, transparent 80%)",
          }}
        />
      )}
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 drop-shadow-[0_6px_14px_rgba(3,58,20,0.38)]"
        aria-label="Logo COMPROVE"
      >
        <defs>
          <clipPath id={clipId}>
            <path d={logoShapePath} />
          </clipPath>

          {/* Main deep 3D emerald glass gradient */}
          <radialGradient
            id={bodyGradId}
            cx="32%"
            cy="26%"
            r="78%"
            fx="28%"
            fy="22%"
          >
            <stop offset="0%" stopColor="#3ad36b" />
            <stop offset="22%" stopColor="#139441" />
            <stop offset="55%" stopColor="#066125" />
            <stop offset="85%" stopColor="#034217" />
            <stop offset="100%" stopColor="#022c0f" />
          </radialGradient>

          {/* Glassy metallic rim gradient */}
          <linearGradient id={rimGradId} x1="12%" y1="8%" x2="88%" y2="92%">
            <stop offset="0%" stopColor="#bbf7d0" stopOpacity="0.95" />
            <stop offset="25%" stopColor="#22c55e" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#043f17" stopOpacity="0.9" />
            <stop offset="82%" stopColor="#16a34a" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#86efac" stopOpacity="0.7" />
          </linearGradient>

          {/* Upper curved glass highlight */}
          <linearGradient id={sheenGradId} x1="20%" y1="0%" x2="65%" y2="80%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.62" />
            <stop offset="35%" stopColor="#bbf7d0" stopOpacity="0.22" />
            <stop offset="70%" stopColor="#22c55e" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          {/* Inner depth vignette */}
          <radialGradient id={innerShadowId} cx="50%" cy="50%" r="50%">
            <stop offset="68%" stopColor="#000000" stopOpacity="0" />
            <stop offset="94%" stopColor="#011f0a" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#011808" stopOpacity="0.7" />
          </radialGradient>

          {/* Rim bevel around the horizontal slot */}
          <linearGradient id={slotGlowId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#86efac" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#4ade80" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#bbf7d0" stopOpacity="0.75" />
          </linearGradient>
        </defs>

        <g clipPath={`url(#${clipId})`}>
          {/* Base emerald sphere */}
          <rect x="0" y="0" width="200" height="200" fill={`url(#${bodyGradId})`} />

          {/* Depth shading */}
          <rect
            x="0"
            y="0"
            width="200"
            height="200"
            fill={`url(#${innerShadowId})`}
          />

          {/* Diagonal sweeping glass reflection (matching Image 2) */}
          <path
            d="M 10 85 C 12 25, 95 2, 168 35 C 138 68, 72 104, 14 115 Z"
            fill={`url(#${sheenGradId})`}
          />

          {/* Top-left bright specular arc */}
          <path
            d="M 28 70 C 42 32, 86 14, 134 19"
            stroke="rgba(255,255,255,0.65)"
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Bottom-right soft bounce light */}
          <path
            d="M 96 184 C 135 184, 168 162, 182 128"
            stroke="rgba(134, 239, 172, 0.48)"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        {/* Outer + slot glass bevel stroke */}
        <path
          d={logoShapePath}
          stroke={`url(#${rimGradId})`}
          strokeWidth="4.5"
          strokeLinejoin="round"
          fill="none"
        />

        {/* Crisp inner highlight along the notch/slot */}
        <path
          d="M 190 91.5 L 97 91.5 A 8.5 8.5 0 0 0 97 108.5 L 190 108.5"
          stroke={`url(#${slotGlowId})`}
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </div>
  );
}
