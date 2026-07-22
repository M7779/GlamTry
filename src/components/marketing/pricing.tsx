"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const tiers = [
  {
    name: "Starter",
    price: "Free",
    period: "",
    description: "Perfect for testing the waters with virtual try-on.",
    highlight: false,
    features: [
      "Up to 500 try-on sessions/mo",
      "1 product category",
      "Basic face tracking",
      "Standard support",
      "GlamTry watermark",
    ],
    cta: "Get Started Free",
    ctaVariant: "outline" as const,
  },
  {
    name: "Professional",
    price: "PKR 24,999",
    period: "/month",
    description: "For growing brands ready to boost conversions.",
    highlight: true,
    features: [
      "Up to 25,000 try-on sessions/mo",
      "All 4 categories",
      "HD face tracking (468 landmarks)",
      "Priority support",
      "No watermark",
      "Analytics dashboard",
      "Custom branding",
    ],
    cta: "Start Free Trial",
    ctaVariant: "gradient" as const,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large retailers with high-volume needs.",
    highlight: false,
    features: [
      "Unlimited try-on sessions",
      "All 4 categories",
      "HD face + body tracking",
      "Dedicated account manager",
      "SLA guarantee (99.9%)",
      "White-label solution",
      "Custom API integrations",
      "On-premise deployment option",
    ],
    cta: "Contact Sales",
    ctaVariant: "outline" as const,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative py-24 lg:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
            Pricing
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-5">
            Simple, Transparent{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Pricing
            </span>
          </h2>
          <p className="text-lg text-foreground-muted max-w-2xl mx-auto">
            Start free, scale as you grow. No hidden fees, no long-term
            contracts.
          </p>
        </motion.div>

        {/* Tier Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-start">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className={`relative rounded-3xl p-8 ${
                tier.highlight
                  ? "bg-gradient-to-b from-primary-900 to-primary-dark text-white border-2 border-primary shadow-2xl scale-[1.02] lg:scale-105 z-10"
                  : "bg-white border border-border-light shadow-sm hover:shadow-md"
              } transition-shadow duration-300`}
            >
              {/* Popular badge */}
              {tier.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-accent to-pink-400 px-4 py-1.5 text-xs font-bold text-white shadow-lg">
                  <Star className="h-3.5 w-3.5 fill-white" />
                  Most Popular
                </div>
              )}

              {/* Tier name */}
              <p
                className={`text-sm font-semibold uppercase tracking-wider mb-3 ${
                  tier.highlight ? "text-white/70" : "text-primary"
                }`}
              >
                {tier.name}
              </p>

              {/* Price */}
              <div className="mb-2">
                <span
                  className={`text-4xl font-bold ${
                    tier.highlight ? "text-white" : "text-foreground"
                  }`}
                >
                  {tier.price}
                </span>
                {tier.period && (
                  <span
                    className={`text-base ml-1 ${
                      tier.highlight ? "text-white/50" : "text-foreground-muted"
                    }`}
                  >
                    {tier.period}
                  </span>
                )}
              </div>

              {/* Description */}
              <p
                className={`text-sm mb-8 ${
                  tier.highlight ? "text-white/60" : "text-foreground-muted"
                }`}
              >
                {tier.description}
              </p>

              {/* CTA */}
              <Button
                variant={tier.ctaVariant}
                size="lg"
                className={`w-full mb-8 ${
                  tier.highlight
                    ? "bg-white text-primary hover:bg-white/90 border-0"
                    : ""
                }`}
              >
                {tier.cta}
              </Button>

              {/* Features list */}
              <ul className="space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check
                      className={`h-4 w-4 mt-0.5 shrink-0 ${
                        tier.highlight ? "text-accent-light" : "text-primary"
                      }`}
                    />
                    <span
                      className={`text-sm ${
                        tier.highlight ? "text-white/80" : "text-foreground-muted"
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
