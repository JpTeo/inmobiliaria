import type { Metadata } from "next";
import { getSiteConfig } from "@/lib/site-config";
import { Hero } from "@/components/home/Hero";
import { FeaturedProperties } from "@/components/home/FeaturedProperties";
import { WhyUs } from "@/components/home/WhyUs";
import { Testimonials } from "@/components/home/Testimonials";

export async function generateMetadata(): Promise<Metadata> {
  const config = await getSiteConfig();
  return {
    title: config.heroTitle ?? config.siteName,
    description: config.heroSubtitle ?? config.tagline ?? undefined,
  };
}

export default async function HomePage() {
  const config = await getSiteConfig();

  return (
    <main>
      <Hero
        title={config.heroTitle ?? config.siteName}
        subtitle={config.heroSubtitle ?? ""}
      />
      <FeaturedProperties />
      <WhyUs />
      <Testimonials />
    </main>
  );
}
