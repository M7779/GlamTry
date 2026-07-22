"use client";

import React from "react";
import { motion } from "framer-motion";

const brands = [
  { name: "Rivaj", letters: "RIVAJ" },
  { name: "BeautifybyAmna", letters: "BEAUTIFYBYAMNA" },
  { name: "Miss Rose", letters: "MISS ROSE" },
  { name: "J.", letters: "J." },
  { name: "Luscious", letters: "LUSCIOUS" },
  { name: "outfitters", letters: "OUTFITTERS" },
  { name: "Engine", letters: "ENGINE" },
  { name: "Cougar", letters: "COUGAR" },
  { name: "Optics Mart", letters: "OPTICS MART" },
];

export function LogoStrip() {
  return (
    <section className="relative border-y border-border-light bg-white py-12 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm font-medium text-foreground-subtle mb-8 tracking-wide uppercase"
        >
          Trusted by forward-thinking retailers
        </motion.p>

        <div className="relative">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-white to-transparent z-10" />

          {/* Scrolling track */}
          <div className="flex gap-16 items-center overflow-hidden">
            <motion.div
              className="flex gap-16 items-center shrink-0"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {/* Duplicate for seamless loop */}
              {[...brands, ...brands].map((brand, i) => (
                <div
                  key={`${brand.name}-${i}`}
                  className="shrink-0 flex items-center justify-center opacity-40 hover:opacity-70 transition-opacity duration-300 grayscale hover:grayscale-0"
                >
                  <span
                    className="text-2xl font-bold tracking-[0.2em] text-foreground-muted select-none"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {brand.letters}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
