"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, Send, Globe, Link2, Heart, Code2 } from "lucide-react";

const footerLinks = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "Live Demo", href: "/demo" },
    { label: "Pricing", href: "#pricing" },
    { label: "Documentation", href: "/documentation" },
  ],
  Company: [
    { label: "Book a Demo", href: "/#book-demo" },
  ],
  Resources: [
    { label: "Documentation", href: "/documentation" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
};

const socialLinks = [
  { icon: Globe, label: "Twitter / X", href: "#" },
  { icon: Link2, label: "LinkedIn", href: "#" },
  { icon: Heart, label: "Instagram", href: "#" },
  { icon: Code2, label: "GitHub", href: "#" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-border-light bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-6">
          {/* Brand + Newsletter Column */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-md">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight">
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Glam
                </span>
                <span className="text-foreground">Try</span>
              </span>
            </Link>
            <p className="text-sm text-foreground-muted leading-relaxed max-w-[280px] mb-6">
              AI-powered virtual try-on experiences that drive more sales for
              Pakistani fashion & beauty brands.
            </p>

            {/* Newsletter signup */}
            <div className="mb-4">
              <p className="text-sm font-semibold text-foreground mb-2">
                Stay in the loop
              </p>
              <form
                className="flex gap-2"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="email"
                  placeholder="you@company.com"
                  className="flex-1 min-w-0 rounded-full border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-foreground-subtle focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                />
                <button
                  type="submit"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-primary to-accent text-white hover:shadow-md transition-shadow cursor-pointer"
                  aria-label="Subscribe to newsletter"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1.5 text-xs font-medium text-primary">
              🇵🇰 Made in Pakistan
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold text-foreground mb-4">
                {title}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-foreground-muted hover:text-primary transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border-light pt-8 sm:flex-row">
          <p className="text-sm text-foreground-subtle">
            © {new Date().getFullYear()} GlamTry. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="flex h-9 w-9 items-center justify-center rounded-full text-foreground-subtle hover:text-primary hover:bg-primary-50 transition-all duration-200"
                aria-label={social.label}
              >
                <social.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
