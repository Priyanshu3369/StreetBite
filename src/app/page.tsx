import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/home/Hero";
import { TrendingVendors } from "@/components/home/TrendingVendors";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <TrendingVendors />
        <HowItWorks />
      </main>
      <Footer />
    </>
  );
}
