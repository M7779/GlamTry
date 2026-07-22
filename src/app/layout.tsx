import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "GlamTry — AI Try-On Experiences That Drive More Sales",
    template: "%s | GlamTry",
  },
  description:
    "Pakistan's leading virtual try-on platform. Let your customers try beauty, eyewear, fashion, and accessories in real-time with AI-powered augmented reality.",
  keywords: [
    "virtual try-on",
    "augmented reality",
    "AI beauty",
    "eyewear try-on",
    "Pakistan fashion tech",
    "GlamTry",
  ],
  openGraph: {
    title: "GlamTry — AI Try-On Experiences That Drive More Sales",
    description:
      "Pakistan's leading virtual try-on platform for beauty, eyewear, fashion & accessories.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1 pt-18">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
