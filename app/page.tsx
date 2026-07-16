import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { WhyUs } from "@/components/home/WhyUs";
import { FeaturedCategories } from "@/components/home/FeaturedCategories";
import { ProcessSnapshot } from "@/components/home/ProcessSnapshot";
import { GlobalMarkets } from "@/components/home/GlobalMarkets";
import { Sustainability } from "@/components/home/Sustainability";
import { Testimonials } from "@/components/home/Testimonials";
import { Newsletter } from "@/components/home/Newsletter";

export const metadata: Metadata = {
  title: "Seafood Processing & Frozen Fish Export",
  description:
    "United Enterprises processes and exports premium frozen shrimp, fish, and cephalopods from Chennai, India, backed by a 200 MT cold storage facility and reliable global logistics.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <WhyUs />
      <FeaturedCategories />
      <ProcessSnapshot />
      <GlobalMarkets />
      <Sustainability />
      <Testimonials />
      <Newsletter />
    </>
  );
}
