import {
  Hero,
  LogoStrip,
  BenefitsGrid,
  TryOnDemoSection,
  StatsBand,
  HowItWorks,
  Integrations,
  Pricing,
  ContactSection,
  CtaBanner,
} from "@/components/marketing";

export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoStrip />
      <BenefitsGrid />
      <TryOnDemoSection />
      <StatsBand />
      <HowItWorks />
      <Integrations />
      <Pricing />
      <ContactSection />
      <CtaBanner />
    </>
  );
}
