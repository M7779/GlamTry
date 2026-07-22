"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { GradientMesh } from "@/components/ui/gradient-mesh";
import {
  ArrowRight,
  Sparkles,
  Glasses,
  Shirt,
  Watch,
  Play,
} from "lucide-react";

const categories = [
  {
    title: "Beauty",
    subtitle: "Lipstick & Makeup",
    icon: Sparkles,
    gradient: "from-pink-500 to-rose-500",
    bgGradient: "from-pink-50 to-rose-50",
    color: "#EC4899",
    description: "AI lip color matching with 468-point face tracking",
  },
  {
    title: "Eyewear",
    subtitle: "Glasses & Sunglasses",
    icon: Glasses,
    gradient: "from-violet-500 to-purple-600",
    bgGradient: "from-violet-50 to-purple-50",
    color: "#7C3AED",
    description: "Frame fitting anchored to eye & nose landmarks",
  },
  {
    title: "Fashion",
    subtitle: "Tops & Dresses",
    icon: Shirt,
    gradient: "from-fuchsia-500 to-pink-500",
    bgGradient: "from-fuchsia-50 to-pink-50",
    color: "#D946EF",
    description: "Outfit overlay using body pose detection",
  },
  {
    title: "Accessories",
    subtitle: "Watches & Jewelry",
    icon: Watch,
    gradient: "from-purple-500 to-indigo-500",
    bgGradient: "from-purple-50 to-indigo-50",
    color: "#8B5CF6",
    description: "Earrings, necklaces & watches with precision placement",
  },
];

function HeroCarousel() {
  const [active, setActive] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % categories.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const cat = categories[active];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotateY: -5 }}
      animate={{ opacity: 1, y: 0, rotateY: 0 }}
      transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
      className="relative w-full max-w-md mx-auto lg:mx-0"
      style={{ perspective: "1200px" }}
    >
      {/* Glow behind card */}
      <div
        className="absolute -inset-4 rounded-3xl blur-2xl opacity-30"
        style={{
          background: `radial-gradient(circle, ${cat.color}44 0%, transparent 70%)`,
        }}
      />

      {/* Main Card */}
      <div className="relative rounded-3xl border border-white/60 bg-white/80 backdrop-blur-xl shadow-xl overflow-hidden">
        {/* Card Header */}
        <div className="p-6 pb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-red-400" />
            <div className="h-3 w-3 rounded-full bg-yellow-400" />
            <div className="h-3 w-3 rounded-full bg-green-400" />
          </div>
          <span className="text-xs font-medium text-foreground-subtle">
            GlamTry Virtual Try-On
          </span>
        </div>

        {/* Category Preview Area */}
        <div className="px-6 pb-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              {/* Mock Try-On Preview */}
              <div
                className={`relative aspect-[4/3] rounded-2xl bg-gradient-to-br ${cat.bgGradient} flex flex-col items-center justify-center overflow-hidden mb-4`}
              >
                {/* Animated rings */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  <div
                    className="h-32 w-32 rounded-full border-2 border-dashed opacity-20"
                    style={{ borderColor: cat.color }}
                  />
                </motion.div>
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  animate={{ rotate: -360 }}
                  transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  <div
                    className="h-48 w-48 rounded-full border border-dashed opacity-10"
                    style={{ borderColor: cat.color }}
                  />
                </motion.div>

                {/* Central icon */}
                <div
                  className={`relative z-10 h-20 w-20 rounded-2xl bg-gradient-to-br ${cat.gradient} flex items-center justify-center shadow-lg`}
                >
                  <cat.icon className="h-10 w-10 text-white" />
                </div>

                {/* Category label */}
                <div className="relative z-10 mt-4 text-center">
                  <p className="text-sm font-bold text-foreground">
                    {cat.title}
                  </p>
                  <p className="text-xs text-foreground-muted">{cat.subtitle}</p>
                </div>

                {/* Sample data badge */}
                <div className="absolute top-3 right-3 rounded-full bg-white/80 backdrop-blur-sm px-2.5 py-1 text-[10px] font-medium text-foreground-subtle">
                  Sample Preview
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-foreground-muted text-center leading-relaxed">
                {cat.description}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Category indicators */}
          <div className="flex items-center justify-center gap-2 mt-5">
            {categories.map((c, i) => (
              <button
                key={c.title}
                onClick={() => setActive(i)}
                className="group relative p-1"
                aria-label={`View ${c.title} category`}
              >
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${i === active ? "w-8" : "w-2"
                    }`}
                  style={{
                    backgroundColor: i === active ? cat.color : "#D1D5DB",
                  }}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Floating badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute -bottom-3 -left-3 z-20 flex items-center gap-2 rounded-full bg-white border border-border-light shadow-lg px-4 py-2"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
          <Play className="h-3.5 w-3.5 text-green-600 fill-green-600" />
        </div>
        <div>
          <p className="text-xs font-bold text-foreground">Live Camera</p>
          <p className="text-[10px] text-foreground-subtle">Real-time AI</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <GradientMesh intensity={0.7} />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — Copy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-primary-50 border border-primary-100 px-4 py-1.5 text-sm font-medium text-primary mb-6">
              <Sparkles className="h-4 w-4" />
              Pakistan&apos;s #1 Virtual Try-On Platform
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[3.75rem] font-bold tracking-tight leading-[1.1] mb-6">
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto] animate-[gradient-shift_6s_ease-in-out_infinite] bg-clip-text text-transparent">
                AI Try-On
              </span>{" "}
              Experiences That Drive More Sales
            </h1>

            <p className="text-lg text-foreground-muted leading-relaxed max-w-xl mb-10">
              Boost conversions and reduce returns for your{" "}
              <strong className="text-foreground">beauty, eyewear</strong> and{" "}
              <strong className="text-foreground">accessory</strong> brand. Let
              customers virtually try before they buy — powered by real-time
              face-tracking AI.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a href="#live-demo">
                <Button variant="gradient" size="xl">
                  Try the Live Demo
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </a>
              <a href="#book-demo">
                <Button variant="outline" size="xl">
                  Book a Demo
                </Button>
              </a>
            </div>

            {/* Social proof micro-stat */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-10 flex items-center gap-6 text-sm text-foreground-muted"
            >
              <div className="flex -space-x-2">
                {[
                  "bg-violet-400",
                  "bg-pink-400",
                  "bg-fuchsia-400",
                  "bg-purple-400",
                ].map((bg, i) => (
                  <div
                    key={i}
                    className={`h-8 w-8 rounded-full ${bg} border-2 border-white flex items-center justify-center text-[10px] font-bold text-white`}
                  >
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <p>
                <strong className="text-foreground">10K+</strong> try-on
                sessions this month
              </p>
            </motion.div>
          </motion.div>

          {/* Right — Animated Carousel Card */}
          <div className="relative lg:pl-8">
            <HeroCarousel />
          </div>
        </div>
      </div>
    </section>
  );
}
