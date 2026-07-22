"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaBanner() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-purple-600 to-accent" />

      {/* Decorative blobs */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-white/5 blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-white/5 blur-3xl translate-x-1/3 translate-y-1/3" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-white/3 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            Let&apos;s Turn Your Shoppers Into{" "}
            <span className="underline decoration-white/30 underline-offset-8 decoration-wavy">
              Happy Customers
            </span>
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">
            Join the growing number of Pakistani brands using AI-powered virtual
            try-on to delight customers, reduce returns, and boost revenue.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="#book-demo">
              <Button
                size="xl"
                className="bg-white text-primary hover:bg-white/90 shadow-lg hover:shadow-xl rounded-full font-bold"
              >
                Book a Demo
                <ArrowRight className="h-5 w-5" />
              </Button>
            </a>
            <Button
              size="xl"
              variant="ghost"
              className="text-white hover:text-white hover:bg-white/10 border-2 border-white/20 rounded-full"
            >
              View Pricing
            </Button>
          </div>

          {/* Trust line */}
          <p className="mt-10 text-sm text-white/40">
            No credit card required · Free 14-day trial · Cancel anytime
          </p>
        </motion.div>
      </div>
    </section>
  );
}
