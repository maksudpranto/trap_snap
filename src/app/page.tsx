import { reader } from "@/lib/keystatic";
import { getFormattedSpots } from "@/lib/data";
import { GemsExploration } from "@/components/GemsExploration";
import { HowItWorks } from "@/components/HowItWorks";
import { Benefits, BenefitItem } from "@/components/Benefits";
import { Newsletter } from "@/components/Newsletter";
import { Footer } from "@/components/Footer";
import { Spot } from "@/data/mockSpots";

export default async function Home() {
  const [hero, benefitsData, explorationData, { formattedSpots, allCities }] = await Promise.all([
    reader.singletons.hero.read(),
    reader.singletons.benefits.read(),
    reader.singletons.exploration.read(),
    getFormattedSpots(),
  ]);

  const featuredSpotSlugs = explorationData?.featuredSpots || [];
  const featuredSpots = formattedSpots.filter(s => featuredSpotSlugs.includes(s.id));

  const heroData = {
    title: hero?.title ?? "Find Your Next Hidden Gem",
    tagline: hero?.tagline ?? "Discover Hidden Corners of Your City",
    image: hero?.image ?? null,
  };

  const benefits = {
    title: benefitsData?.title ?? "Why Choose TripSnap?",
    description: benefitsData?.description ?? "We make travel spontaneous, easy, and authentic for everyone.",
    image: benefitsData?.image ?? null,
    items: (benefitsData?.items ?? [
      { title: "Hyper-Local", description: "Suggestions tailored to your exact neighborhood, not just the city.", icon: "Map" },
      { title: "Instant Access", description: "No long forms. Just open and explore what's around you right now.", icon: "Zap" },
      { title: "Hidden Gems", description: "We skip the tourist traps and show you what local pros love.", icon: "Heart" },
      { title: "Curated Quality", description: "Highly rated spots verified by our community of urban explorers.", icon: "Shield" },
    ]) as BenefitItem[],
  };

  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        <GemsExploration
          initialSpots={formattedSpots}
          heroData={heroData}
          allCities={allCities}
          featuredSpots={featuredSpots}
        />
        <HowItWorks />
        <Benefits data={benefits} />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
