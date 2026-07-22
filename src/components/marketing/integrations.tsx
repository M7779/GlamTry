"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const platforms = [
  {
    name: "Shopify",
    description: "One-click install from the Shopify App Store",
  },
  {
    name: "WooCommerce",
    description: "WordPress plugin with zero-config setup",
  },
  {
    name: "Magento",
    description: "Extension for Adobe Commerce & Magento OS",
  },
  {
    name: "Custom API",
    description: "RESTful API & JS SDK for any platform",
  },
];

export function Integrations() {
  return (
    <section className="relative py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
              Integrations
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-5">
              Works With Your{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Existing Store
              </span>
            </h2>
            <p className="text-lg text-foreground-muted leading-relaxed mb-8 max-w-lg">
              Integrate GlamTry in under 15 minutes. Our plug-and-play SDKs
              and plugins work with every major e-commerce platform — or build
              a custom integration with our API.
            </p>
            <Link href="/documentation">
              <Button variant="outline" size="lg">
                View Documentation
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </motion.div>

          {/* Right — platform cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {platforms.map((platform, i) => (
              <motion.div
                key={platform.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
                className="group rounded-2xl border border-border-light bg-white p-6 hover:shadow-md hover:border-primary-light/30 transition-all duration-300"
              >
                {/* Platform icon placeholder */}
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 border border-primary-100 group-hover:bg-primary-100 transition-colors">
                  <Code className="h-5 w-5 text-primary" />
                </div>

                <h3 className="text-base font-bold text-foreground mb-1">
                  {platform.name}
                </h3>
                <p className="text-sm text-foreground-muted leading-relaxed">
                  {platform.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
