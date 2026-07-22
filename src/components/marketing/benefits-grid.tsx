"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  PackageCheck,
  Timer,
  Layers,
} from "lucide-react";

const benefits = [
  {
    icon: TrendingUp,
    title: "Increase Conversions",
    stat: "20–70%",
    description:
      "Shoppers who try products virtually are dramatically more likely to purchase. Our merchants see conversion lifts of 20–70% on try-on enabled products.",
    gradient: "from-emerald-500 to-teal-500",
    bgGlow: "rgba(16, 185, 129, 0.08)",
  },
  {
    icon: PackageCheck,
    title: "Reduce Returns",
    stat: "Up to 30%",
    description:
      "When customers know exactly how a product looks on them, they keep it. Reduce costly returns by up to 30% with confident purchases.",
    gradient: "from-blue-500 to-cyan-500",
    bgGlow: "rgba(59, 130, 246, 0.08)",
  },
  {
    icon: Timer,
    title: "Engage Shoppers Longer",
    stat: "2.4× more time",
    description:
      "Virtual try-on turns passive browsing into active play. Shoppers spend 2.4× more time on product pages with try-on, increasing discovery and basket size.",
    gradient: "from-amber-500 to-orange-500",
    bgGlow: "rgba(245, 158, 11, 0.08)",
  },
  {
    icon: Layers,
    title: "Multi-Category Coverage",
    stat: "3 categories",
    description:
      "Go beyond beauty-only competitors. GlamTry covers Beauty, Eyewear, and Accessories — one platform for your entire catalog.",
    gradient: "from-violet-500 to-purple-500",
    bgGlow: "rgba(124, 58, 237, 0.08)",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export function BenefitsGrid() {
  return (
    <section id="features" className="relative py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
            Why GlamTry
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-5">
            Real Results for{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Real Brands
            </span>
          </h2>
          <p className="text-lg text-foreground-muted max-w-2xl mx-auto">
            Our virtual try-on technology delivers measurable impact across
            every metric that matters to your business.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {benefits.map((benefit) => (
            <motion.div
              key={benefit.title}
              variants={cardVariants}
              className="group relative rounded-2xl border border-border-light bg-white p-7 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              style={{
                boxShadow: `0 0 0 0 transparent`,
              }}
              whileHover={{
                boxShadow: `0 8px 40px ${benefit.bgGlow}`,
              }}
            >
              {/* Icon */}
              <div
                className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${benefit.gradient} shadow-md`}
              >
                <benefit.icon className="h-6 w-6 text-white" />
              </div>

              {/* Stat */}
              <p
                className={`text-2xl font-bold bg-gradient-to-r ${benefit.gradient} bg-clip-text text-transparent mb-1`}
              >
                {benefit.stat}
              </p>

              {/* Title */}
              <h3 className="text-base font-bold text-foreground mb-3">
                {benefit.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-foreground-muted leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
