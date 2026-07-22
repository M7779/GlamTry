"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GradientMeshProps {
  className?: string;
  /** Control opacity: 0–1 */
  intensity?: number;
}

export function GradientMesh({ className, intensity = 0.6 }: GradientMeshProps) {
  return (
    <div
      className={cn("absolute inset-0 overflow-hidden pointer-events-none -z-10", className)}
      aria-hidden="true"
    >
      {/* Main gradient base */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg, rgba(124, 58, 237, ${intensity * 0.08}) 0%, rgba(236, 72, 153, ${intensity * 0.06}) 50%, rgba(124, 58, 237, ${intensity * 0.04}) 100%)`,
        }}
      />

      {/* Animated blobs */}
      <motion.div
        className="absolute rounded-full blur-3xl"
        style={{
          width: "40%",
          height: "40%",
          top: "10%",
          left: "10%",
          background: `radial-gradient(circle, rgba(124, 58, 237, ${intensity * 0.15}) 0%, transparent 70%)`,
        }}
        animate={{
          x: [0, 30, -20, 0],
          y: [0, -25, 15, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute rounded-full blur-3xl"
        style={{
          width: "35%",
          height: "35%",
          top: "30%",
          right: "5%",
          background: `radial-gradient(circle, rgba(236, 72, 153, ${intensity * 0.12}) 0%, transparent 70%)`,
        }}
        animate={{
          x: [0, -25, 20, 0],
          y: [0, 20, -30, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute rounded-full blur-3xl"
        style={{
          width: "30%",
          height: "30%",
          bottom: "10%",
          left: "25%",
          background: `radial-gradient(circle, rgba(167, 139, 250, ${intensity * 0.1}) 0%, transparent 70%)`,
        }}
        animate={{
          x: [0, 20, -15, 0],
          y: [0, -15, 25, 0],
          scale: [1, 1.05, 0.95, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Subtle noise overlay for texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}
