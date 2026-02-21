"use client";

import { useState, useMemo } from "react";
import { Search, Compass, Utensils, Landmark, TreePine, Zap, Plus } from "lucide-react";
import { mockSpots, Spot, Category } from "@/data/mockSpots";
import { SpotCard } from "@/components/SpotCard";
import { SpotDetailModal } from "@/components/SpotDetailModal";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const categories: { label: Category; icon: any }[] = [
  { label: "Food", icon: Utensils },
  { label: "Culture", icon: Landmark },
  { label: "Nature", icon: TreePine },
  { label: "Activities", icon: Zap },
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<Category | "All">("All");
  const [selectedSpot, setSelectedSpot] = useState<Spot | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSpots = useMemo(() => {
    return mockSpots.filter((spot) => {
      const matchesCategory = selectedCategory === "All" || spot.category === selectedCategory;
      const matchesSearch = spot.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        spot.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleSurpriseMe = () => {
    const randomSpot = mockSpots[Math.floor(Math.random() * mockSpots.length)];
    setSelectedSpot(randomSpot);
  };

  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-black">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white dark:bg-zinc-900 pb-20 pt-24 sm:pt-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-full w-full max-w-7xl">
          <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-secondary/10 blur-3xl" />
        </div>

        <div className="container relative mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-extrabold tracking-tight text-dark dark:text-white sm:text-7xl"
          >
            Find Your Next <span className="gradient-text">Hidden Gem</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-light dark:text-zinc-400"
          >
            Instant, hyper-local travel suggestions for the curious traveler.
            Skip the crowds and discover the magic right around the corner.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-10 flex max-w-md flex-col gap-4 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-light" />
              <input
                type="text"
                placeholder="Search spots..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-2xl border-none bg-zinc-100 py-4 pl-12 pr-4 font-medium text-dark focus:ring-2 focus:ring-primary dark:bg-zinc-800 dark:text-white"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 flex flex-wrap justify-center gap-4"
          >
            <button
              onClick={() => setSelectedCategory("All")}
              className="flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-bold text-white shadow-lg shadow-primary/20 transition-transform active:scale-95"
            >
              <Compass className="h-5 w-5" />
              Gems Near Me
            </button>
            <button
              onClick={handleSurpriseMe}
              className="flex items-center gap-2 rounded-xl bg-zinc-100 px-6 py-3 font-bold text-dark transition-transform active:scale-95 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-white dark:hover:bg-zinc-700"
            >
              <Zap className="h-5 w-5 text-accent" />
              Surprise Me
            </button>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto mt-12 px-4">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => setSelectedCategory("All")}
            className={cn(
              "rounded-full px-6 py-2 text-sm font-bold transition-all",
              selectedCategory === "All"
                ? "bg-dark text-white dark:bg-white dark:text-black"
                : "bg-white text-light hover:bg-zinc-100 dark:bg-zinc-900 dark:hover:bg-zinc-800"
            )}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.label}
              onClick={() => setSelectedCategory(cat.label)}
              className={cn(
                "flex items-center gap-2 rounded-full px-6 py-2 text-sm font-bold transition-all",
                selectedCategory === cat.label
                  ? "bg-dark text-white dark:bg-white dark:text-black"
                  : "bg-white text-light hover:bg-zinc-100 dark:bg-zinc-900 dark:hover:bg-zinc-800"
              )}
            >
              <cat.icon className="h-4 w-4" />
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="container mx-auto mt-12 px-4 pb-24">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSpots.map((spot, index) => (
            <motion.div
              key={spot.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <SpotCard spot={spot} onClick={setSelectedSpot} />
            </motion.div>
          ))}
        </div>

        {filteredSpots.length === 0 && (
          <div className="py-20 text-center">
            <Compass className="mx-auto h-12 w-12 text-zinc-300" />
            <p className="mt-4 text-lg font-medium text-light">No gems found matching your search.</p>
          </div>
        )}
      </section>

      {/* Submit FAB */}
      <button className="fixed bottom-8 right-8 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white shadow-2xl shadow-primary/40 transition-transform hover:scale-110 active:scale-90 sm:h-20 sm:w-20">
        <Plus className="h-8 w-8 sm:h-10 sm:w-10" />
      </button>

      <SpotDetailModal spot={selectedSpot} onClose={() => setSelectedSpot(null)} />
    </main>
  );
}
