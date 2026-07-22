import React from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles, ShieldCheck, Cpu, Layers, Code2, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Documentation — Integration & Architecture Overview",
  description:
    "Explore GlamTry's virtual try-on architecture, privacy model, supported categories, and integration approach for ecommerce platforms.",
};

export default function DocumentationPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Top Header Bar */}
      <div className="border-b border-border-light bg-white sticky top-16 z-30">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="ghost" size="sm" className="gap-1.5 -ml-2">
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Home</span>
              </Button>
            </Link>
            <div className="h-5 w-px bg-border-light" />
            <h1 className="text-sm font-bold text-foreground">GlamTry Documentation</h1>
          </div>
          <Link href="/demo">
            <Button variant="gradient" size="sm">
              Launch Live Demo
            </Button>
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-6 py-12 lg:py-16">
        {/* Page Title Header */}
        <div className="mb-12 border-b border-border-light pb-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary-50 border border-primary-100 px-3.5 py-1 text-xs font-semibold text-primary mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            Business & Technical Documentation
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Platform & Integration Overview
          </h1>
          <p className="text-lg text-foreground-muted leading-relaxed">
            Everything you need to know about GlamTry&apos;s AI try-on engine, on-device privacy model, supported categories, and deployment roadmap.
          </p>
        </div>

        {/* Content Sections */}
        <div className="space-y-12">
          {/* Section 1: Overview */}
          <section className="rounded-3xl border border-border-light bg-white p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-xl bg-primary-50 flex items-center justify-center text-primary font-bold">
                <Cpu className="h-5 w-5" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">1. How GlamTry Works</h2>
            </div>
            <p className="text-foreground-muted leading-relaxed mb-4">
              GlamTry is an AI-powered virtual try-on engine engineered specifically for retail ecommerce. Using real-time facial landmark detection (powered by MediaPipe Face Mesh and WebAssembly), GlamTry maps 468 3D landmark points on a shopper&apos;s face instantly through their device camera or uploaded photo.
            </p>
            <p className="text-foreground-muted leading-relaxed">
              Product assets (lipsticks, glasses frames, earrings) are scaled, rotated, and shaded dynamically in real-time HTML5 canvas rendering to maintain natural perspective as users turn or move their head.
            </p>
          </section>

          {/* Section 2: Supported Categories */}
          <section className="rounded-3xl border border-border-light bg-white p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600 font-bold">
                <Layers className="h-5 w-5" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">2. Supported Try-On Categories</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-2xl bg-background-alt p-5 border border-border-light">
                <h3 className="font-bold text-foreground mb-2">💄 Beauty</h3>
                <p className="text-sm text-foreground-muted leading-relaxed">
                  Real-time lipstick, foundation, and blush color overlays with configurable texture finish (matte, gloss, shimmer) and lip contour mapping.
                </p>
              </div>
              <div className="rounded-2xl bg-background-alt p-5 border border-border-light">
                <h3 className="font-bold text-foreground mb-2">👓 Eyewear</h3>
                <p className="text-sm text-foreground-muted leading-relaxed">
                  Optical and sunglasses PNG overlays scaled to outer-eye distance, with live head rotation tracking and lens tint opacity controls.
                </p>
              </div>
              <div className="rounded-2xl bg-background-alt p-5 border border-border-light">
                <h3 className="font-bold text-foreground mb-2">✨ Accessories</h3>
                <p className="text-sm text-foreground-muted leading-relaxed">
                  Bilateral ear-worn jewelry (jhumkas, studs, drop earrings) anchored to outer earlobe landmarks with dynamic sizing.
                </p>
              </div>
            </div>
          </section>

          {/* Section 3: Privacy & Security */}
          <section className="rounded-3xl border border-border-light bg-white p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-xl bg-green-50 flex items-center justify-center text-green-600 font-bold">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">3. Privacy & On-Device Architecture</h2>
            </div>
            <p className="text-foreground-muted leading-relaxed mb-4">
              GlamTry is built with a strict <strong>privacy-first model</strong>. All facial landmark detection, AI model execution, and canvas rendering happen entirely client-side inside the user&apos;s web browser.
            </p>
            <ul className="space-y-3 text-sm text-foreground-muted">
              <li className="flex items-start gap-2.5">
                <span className="h-2 w-2 rounded-full bg-green-500 mt-2 shrink-0" />
                <span><strong>Zero Server Video Transmission:</strong> Camera frames never leave the user&apos;s local device memory.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="h-2 w-2 rounded-full bg-green-500 mt-2 shrink-0" />
                <span><strong>No Biometric Data Stored:</strong> Face mesh coordinates exist only in volatile frame memory and are discarded instantly.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="h-2 w-2 rounded-full bg-green-500 mt-2 shrink-0" />
                <span><strong>GDPR & Local Data Compliant:</strong> Requires zero user sign-in or personal biometric storage consent servers.</span>
              </li>
            </ul>
          </section>

          {/* Section 4: Integration Roadmap */}
          <section className="rounded-3xl border border-border-light bg-white p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 font-bold">
                <Code2 className="h-5 w-5" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">4. Integration Approach & Deployment Roadmap</h2>
            </div>
            <p className="text-foreground-muted leading-relaxed mb-6">
              GlamTry is designed to easily integrate with standard storefronts via custom embeddable widgets or API hooks.
            </p>

            <div className="space-y-4">
              <div className="rounded-2xl border border-border-light p-5 bg-background-alt">
                <div className="flex items-center gap-2 mb-2">
                  <span className="rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary">Current Method</span>
                  <h3 className="font-bold text-foreground">Embeddable Web Component</h3>
                </div>
                <p className="text-sm text-foreground-muted leading-relaxed">
                  Integrate GlamTry into any custom store (React, Next.js, HTML) by embedding our lightweight JS SDK or iframe widget with product SKU metadata.
                </p>
              </div>

              <div className="rounded-2xl border border-border-light p-5 bg-background-alt">
                <div className="flex items-center gap-2 mb-2">
                  <span className="rounded-md bg-amber-100 text-amber-800 px-2 py-0.5 text-xs font-bold">In Development / Roadmap</span>
                  <h3 className="font-bold text-foreground">Turnkey Platform Plugins</h3>
                </div>
                <p className="text-sm text-foreground-muted leading-relaxed">
                  Pre-built one-click app integrations for <strong>Shopify</strong>, <strong>WooCommerce</strong>, and <strong>Magento</strong> are currently on our release roadmap to enable zero-code setup for store owners.
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 rounded-3xl bg-gradient-to-r from-primary to-accent p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-3">Ready to Evaluate GlamTry for Your Brand?</h2>
          <p className="text-white/80 max-w-xl mx-auto mb-6 text-sm">
            Contact our engineering and sales team to discuss custom integrations, product asset onboarding, or private staging trials.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/#book-demo">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-bold">
                Book a Technical Demo
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
