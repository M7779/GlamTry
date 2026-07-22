"use client";

import React from "react";
import { motion } from "framer-motion";
import { Search, Camera, TrendingUp, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Pick a Product",
    description:
      "Browse your favorite beauty, eyewear, or accessory products and select any item to try on.",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    number: "02",
    icon: Camera,
    title: "Try It On Instantly",
    description:
      "Your camera activates and AI face-tracking places the product on you in real-time. See it from every angle.",
    gradient: "from-fuchsia-500 to-pink-500",
  },
  {
    number: "03",
    icon: TrendingUp,
    title: "See the Business Impact",
    description:
      "Watch how real-time virtual try-on boosts buyer confidence, drives higher conversion rates, and reduces returns for your catalog.",
    gradient: "from-pink-500 to-rose-500",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative py-24 lg:py-32 bg-white"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16 lg:mb-20"
        >
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
            How It Works
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-5">
            Three Steps to{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Try-On Magic
            </span>
          </h2>
          <p className="text-lg text-foreground-muted max-w-2xl mx-auto">
            Getting started is effortless — for both your shoppers and your dev
            team.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative text-center"
            >
              {/* Connector arrow (not on last item) */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-14 -right-6 lg:-right-8 z-10">
                  <ArrowRight className="h-5 w-5 text-border" />
                </div>
              )}

              {/* Step number + icon */}
              <div className="relative inline-flex mb-6">
                <div
                  className={`relative h-28 w-28 rounded-3xl bg-gradient-to-br ${step.gradient} flex items-center justify-center shadow-lg`}
                >
                  <step.icon className="h-12 w-12 text-white" />
                </div>
                {/* Number badge */}
                <div className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-white border-2 border-border-light flex items-center justify-center text-xs font-bold text-foreground shadow-sm">
                  {step.number}
                </div>
              </div>

              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-sm text-foreground-muted leading-relaxed max-w-xs mx-auto">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
