"use client";

import React, { useState, useCallback, useMemo } from "react";
import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

const THEMES = {
  emerald: "from-[#033d17] via-[#076929] to-[#0f9840]",
  primary: "from-[#04471b] via-[#09732e] to-[#15803d]",
  secondary: "from-[#064e24] via-[#0d7f3a] to-[#16a34a]",
  accent: "from-[#05441a] via-[#0b6e2c] to-[#22c55e]",
} as const;

export type ThemeType = keyof typeof THEMES;

interface MousePos {
  readonly x: number;
  readonly y: number;
}

export interface Card3DProps {
  title: string;
  image?: string;
  theme?: ThemeType;
  gradient?: string;
  onClick?: () => void;
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "minimal" | "premium";
  disabled?: boolean;
  loading?: boolean;
}

export interface CardData {
  id: string;
  title: string;
  image?: string;
  theme?: ThemeType;
  gradient?: string;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
}

interface Card3DListProps {
  cards: CardData[];
  className?: string;
  columns?: 1 | 2 | 3 | 4;
  gap?: "sm" | "md" | "lg" | "xl";
  size?: "sm" | "md" | "lg";
  variant?: "default" | "minimal" | "premium";
  animated?: boolean;
  staggerDelay?: number;
}

const SIZES = {
  sm: "h-48 sm:h-52",
  md: "h-56 sm:h-60",
  lg: "h-72 sm:h-80",
} as const;

const VARIANTS = {
  default: "shadow-lg hover:shadow-2xl",
  minimal: "shadow-md hover:shadow-lg border border-emerald-500/15",
  premium:
    "shadow-[0_14px_34px_rgba(3,56,20,0.16)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.55)] hover:shadow-[0_22px_48px_rgba(11,132,52,0.32)] ring-1 ring-emerald-900/15 dark:ring-emerald-400/20 hover:ring-emerald-500/60 dark:hover:ring-emerald-400/60",
} as const;

const GRIDS = {
  1: "grid-cols-1",
  2: "grid-cols-1 md:grid-cols-2",
  3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
} as const;

const GAPS = {
  sm: "gap-4",
  md: "gap-6",
  lg: "gap-7",
  xl: "gap-9",
} as const;

const containerVariants: Variants = {
  hidden: { opacity: 0, scale: 0.98 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
      duration: 0.45,
      ease: [0.23, 1, 0.32, 1] as const,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 28, rotateX: -12, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 14,
      mass: 0.7,
    },
  },
};

export const Card3D = React.forwardRef<HTMLDivElement, Card3DProps>(
  (
    {
      title,
      image,
      theme = "emerald",
      gradient,
      onClick,
      className,
      size = "md",
      variant = "premium",
      disabled = false,
      loading = false,
    },
    ref
  ) => {
    const [mousePos, setMousePos] = useState<MousePos>({ x: 0, y: 0 });
    const [hovered, setHovered] = useState(false);

    const finalGradient = useMemo(
      () => gradient || THEMES[theme],
      [gradient, theme]
    );

    const handleMove = useCallback(
      (e: React.MouseEvent<HTMLDivElement>) => {
        if (disabled) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        setMousePos({
          x: (x / rect.width - 0.5) * 20,
          y: (y / rect.height - 0.5) * -20,
        });
      },
      [disabled]
    );

    const handleEnter = useCallback(() => {
      if (disabled) return;
      setHovered(true);
    }, [disabled]);

    const handleLeave = useCallback(() => {
      if (disabled) return;
      setHovered(false);
      setMousePos({ x: 0, y: 0 });
    }, [disabled]);

    const handleClick = useCallback(() => {
      if (disabled || loading || !onClick) return;
      onClick();
    }, [disabled, loading, onClick]);

    const handleKeyDown = useCallback(
      (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (disabled || loading || !onClick) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      },
      [disabled, loading, onClick]
    );

    return (
      <motion.div
        ref={ref}
        className={cn(
          "group relative w-full overflow-hidden rounded-2xl transform-gpu transition-shadow duration-500 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400",
          SIZES[size],
          VARIANTS[variant],
          onClick && !disabled && !loading && "cursor-pointer",
          disabled && "opacity-50 cursor-not-allowed",
          loading && "pointer-events-none",
          className
        )}
        onMouseMove={handleMove}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        onKeyDown={handleKeyDown}
        animate={{
          rotateX: disabled ? 0 : mousePos.y,
          rotateY: disabled ? 0 : mousePos.x,
          z: disabled ? 0 : hovered ? 26 : 0,
        }}
        transition={{ type: "spring", stiffness: 380, damping: 32, mass: 0.8 }}
        whileTap={
          disabled || !onClick
            ? {}
            : {
                scale: 0.975,
                rotateX: mousePos.y + 3,
                rotateY: mousePos.x + 3,
              }
        }
        onClick={handleClick}
        style={{ transformStyle: "preserve-3d", perspective: "1200px" }}
        role={onClick ? "button" : "article"}
        tabIndex={onClick && !disabled ? 0 : -1}
        aria-label={title}
      >
        {/* Background image / emerald fallback */}
        <motion.div
          className={cn(
            "absolute inset-0 rounded-2xl",
            image ? "bg-[#043114]" : `bg-gradient-to-br ${finalGradient}`
          )}
          animate={{ scale: hovered ? 1.06 : 1 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          style={{ transform: "translateZ(-10px)" }}
        >
          {image && (
            <img
              src={image}
              alt={title}
              className="h-full w-full object-cover transition-transform duration-500"
              loading="lazy"
            />
          )}
        </motion.div>

        {/* Emerald-tinted atmospheric overlay & strong bottom scrim for readability */}
        <motion.div
          className="absolute inset-0 rounded-2xl"
          style={{
            background:
              image
                ? "transparent"
                : "linear-gradient(180deg, rgba(2,28,11,0.18) 0%, rgba(3,44,17,0.32) 48%, rgba(2,22,9,0.88) 100%)",
            transform: "translateZ(5px)",
          }}
          animate={{ opacity: hovered ? 0.88 : 1 }}
          transition={{ duration: 0.3 }}
        />

        {/* Subtle emerald tint shift on hover */}
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            background:
              image
                ? "transparent"
                : "linear-gradient(135deg, rgba(16,185,129,0.22) 0%, transparent 55%, rgba(5,78,30,0.35) 100%)",
            transform: "translateZ(8px)",
          }}
          animate={{ opacity: hovered ? 0.95 : 0.35 }}
          transition={{ duration: 0.3 }}
        />

        {/* Dynamic specular light sweep following cursor */}
        <motion.div
          className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none"
          style={{ transform: "translateZ(15px)" }}
        >
          <motion.div
            className="absolute -inset-full"
            animate={{
              background: hovered
                ? `linear-gradient(${mousePos.x + 135}deg, transparent 40%, rgba(167,243,208,0.26) 50%, transparent 60%)`
                : "transparent",
            }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>

        {/* Card content: NO top-left SVG icon, ONLY the screen name at the bottom */}
        <motion.div
          className="relative z-20 flex h-full flex-col justify-between p-5 text-white"
          style={{ transform: "translateZ(20px)" }}
        >
          {/* Top row: left intentionally empty (no SVG icon), subtle emerald status dot on right */}
          <div className="flex justify-end items-start">
            <motion.div
              className="relative"
              animate={{ scale: hovered ? 1.25 : 1 }}
              transition={{ duration: 0.3 }}
            >
              <div className="h-2.5 w-2.5 rounded-full bg-emerald-300/60 backdrop-blur-sm" />
              {!disabled && (
                <motion.div
                  className="absolute inset-0 h-2.5 w-2.5 rounded-full bg-emerald-300"
                  animate={{
                    scale: hovered ? [1, 1.6, 1] : 1,
                    opacity: hovered ? [0.85, 0.25, 0.85] : 0.75,
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: hovered ? Infinity : 0,
                    ease: "easeInOut",
                  }}
                />
              )}
            </motion.div>
          </div>

          {/* Bottom row: ONLY the screen/area name */}
          <motion.div
            className="pt-4"
            animate={{ y: hovered ? -3 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.h3
              className="text-lg sm:text-xl font-semibold tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]"
              animate={{ scale: hovered ? 1.02 : 1 }}
              transition={{ duration: 0.3 }}
            >
              {title}
            </motion.h3>
            <motion.div
              className="mt-1.5 h-0.5 rounded-full bg-gradient-to-r from-emerald-400 to-green-200"
              initial={{ width: "24px", opacity: 0.65 }}
              animate={{
                width: hovered ? "56px" : "24px",
                opacity: hovered ? 1 : 0.65,
              }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>
        </motion.div>

        {/* Glassy rim highlight */}
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.22) 0%, transparent 30%, transparent 70%, rgba(74,222,128,0.18) 100%)",
            transform: "translateZ(25px)",
          }}
          animate={{ opacity: hovered ? 1 : 0.6 }}
          transition={{ duration: 0.3 }}
        />

        {/* Loading overlay */}
        {loading && (
          <motion.div
            className="absolute inset-0 bg-black/35 backdrop-blur-sm rounded-2xl flex items-center justify-center"
            style={{ transform: "translateZ(30px)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="w-6 h-6 border-2 border-emerald-200/30 border-t-emerald-400 rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>
        )}
      </motion.div>
    );
  }
);

Card3D.displayName = "Card3D";

export const Card3DList: React.FC<Card3DListProps> = ({
  cards,
  className,
  columns = 4,
  gap = "md",
  size = "md",
  variant = "premium",
  animated = true,
  staggerDelay = 0.05,
}) => {
  const gridClass = useMemo(() => GRIDS[columns], [columns]);
  const gapClass = useMemo(() => GAPS[gap], [gap]);

  const customVariants = useMemo<Variants>(
    () => ({
      ...containerVariants,
      visible: {
        opacity: 1,
        scale: 1,
        transition: {
          staggerChildren: staggerDelay,
          delayChildren: 0.08,
          duration: 0.45,
          ease: [0.23, 1, 0.32, 1] as const,
        },
      },
    }),
    [staggerDelay]
  );

  const elements = useMemo(
    () =>
      cards.map((card) => (
        <motion.div
          key={card.id}
          variants={animated ? itemVariants : undefined}
          style={{ transformStyle: "preserve-3d" }}
        >
          <Card3D
            title={card.title}
            image={card.image}
            theme={card.theme}
            gradient={card.gradient}
            onClick={card.onClick}
            size={size}
            variant={variant}
            disabled={card.disabled}
            loading={card.loading}
          />
        </motion.div>
      )),
    [cards, size, variant, animated]
  );

  return (
    <motion.div
      className={cn("relative grid w-full", gridClass, gapClass, className)}
      variants={animated ? customVariants : undefined}
      initial={animated ? "hidden" : undefined}
      animate={animated ? "visible" : undefined}
      style={{ perspective: "1500px", transformStyle: "preserve-3d" }}
    >
      {elements}
    </motion.div>
  );
};
