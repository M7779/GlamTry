"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Glasses, Watch, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const tabs = [
  { key: "beauty", label: "Beauty", icon: Sparkles },
  { key: "eyewear", label: "Eyewear", icon: Glasses },
  { key: "accessories", label: "Accessories", icon: Watch },
];

export function TryOnDemoSection() {
  return (
    <section id="live-demo" className="relative py-24 lg:py-32 bg-background-alt overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 flex flex-col items-center">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
            Interactive Demo
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-5">
            See It. Try It.{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Love It.
            </span>
          </h2>
          <p className="text-lg text-foreground-muted max-w-2xl mx-auto">
            Experience GlamTry&apos;s virtual try-on right here. Pick a category,
            enable your camera, and see the magic in action.
          </p>
        </motion.div>

        {/* Category Links */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-10"
        >
          {tabs.map((tab) => (
            <Link key={tab.key} href={`/demo/${tab.key}`}>
              <div className="relative flex items-center gap-2 rounded-full px-6 py-3 text-base font-semibold transition-all duration-200 cursor-pointer text-foreground-muted hover:text-foreground bg-white border border-border-light hover:border-primary-light hover:shadow-md hover:-translate-y-1 group">
                <span className="relative z-10 flex items-center gap-2">
                  <tab.icon className="h-5 w-5 text-primary group-hover:text-accent transition-colors" />
                  {tab.label} Try-On
                </span>
              </div>
            </Link>
          ))}
        </motion.div>

        {/* Launch Full Demo Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Link href="/demo">
            <Button variant="gradient" size="lg" className="px-8 rounded-full shadow-lg hover:shadow-xl group">
              Launch Full Demo
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
