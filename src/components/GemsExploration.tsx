"use client";

import { useState, useMemo } from "react";
import { Search, Compass, Utensils, Landmark, TreePine, Zap, Plus, MapPin, Map as MapIcon, ChevronRight, X, Clock, Navigation, Sparkles, ArrowUpRight, ChevronDown } from "lucide-react";
import { Spot, Category } from "@/data/mockSpots";
import { SpotCard } from "@/components/SpotCard";
import { SpotDetailModal } from "@/components/SpotDetailModal";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { CitySelector } from "./CitySelector";

const categories: { label: Category; icon: any }[] = [
    { label: "Food", icon: Utensils },
    { label: "Culture", icon: Landmark },
    { label: "Nature", icon: TreePine },
    { label: "Activities", icon: Zap },
    { label: "Viewpoint", icon: MapIcon },
];

interface HeroData {
    title: string;
    tagline: string;
    image: string | null;
}

interface GemsExplorationProps {
    initialSpots: (Spot & { city?: string })[];
    heroData: HeroData;
    allCities?: string[];
    featuredSpots?: Spot[];
}

export function GemsExploration({ initialSpots, heroData, allCities = [], featuredSpots = [] }: GemsExplorationProps) {
    const router = useRouter();
    const [selectedCategory, setSelectedCategory] = useState<Category | "All">("All");
    const [selectedCity, setSelectedCity] = useState<string>("");
    const [selectedSpot, setSelectedSpot] = useState<Spot | null>(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [itinerary, setItinerary] = useState<Spot[]>([]);

    // Use provided cities or derive from spots
    const cities = useMemo(() => {
        if (allCities.length > 0) return allCities;

        const citySet = new Set<string>();
        initialSpots.forEach(s => {
            if (s.city) citySet.add(s.city);
        });
        return Array.from(citySet).sort();
    }, [initialSpots, allCities]);

    const filteredSpots = useMemo(() => {
        return initialSpots.filter((spot) => {
            const matchesCategory = selectedCategory === "All" || spot.category === selectedCategory;
            const matchesCity = spot.city === selectedCity;
            const effectiveSearchQuery = searchQuery.trim().toLowerCase();
            const matchesSearch = effectiveSearchQuery.length < 3
                ? true
                : spot.name.toLowerCase().includes(effectiveSearchQuery) ||
                spot.description.toLowerCase().includes(effectiveSearchQuery);

            return matchesCategory && matchesSearch && matchesCity;
        });
    }, [selectedCategory, selectedCity, searchQuery, initialSpots]);

    const handleSurpriseMe = () => {
        const pool = selectedCity === ""
            ? initialSpots
            : initialSpots.filter(s => s.city === selectedCity);

        if (pool.length === 0) return;
        const randomSpot = pool[Math.floor(Math.random() * pool.length)];

        // Auto-select city if not selected
        if (!selectedCity && randomSpot.city) {
            setSelectedCity(randomSpot.city);
        }

        setSelectedSpot(randomSpot);

        // Auto-add to itinerary if not already there (UX Efficiency: 1-click discovery)
        if (!itinerary.find(s => s.id === randomSpot.id) && itinerary.length < 10) {
            setItinerary(prev => [...prev, randomSpot]);
        }
    };

    const handleCityChange = (city: string) => {
        setSelectedCity(city);
        setSelectedCategory("All");
        setSearchQuery("");
    };

    const addToItinerary = (spot: Spot) => {
        if (itinerary.length >= 10) {
            alert("Maximum 10 spots allowed for your itinerary.");
            return;
        }
        if (itinerary.some((s) => s.id === spot.id)) {
            alert("This spot is already in your itinerary.");
            return;
        }
        setItinerary([...itinerary, spot]);
    };

    const removeFromItinerary = (id: string) => {
        setItinerary(itinerary.filter((s) => s.id !== id));
    };

    const generatePlan = () => {
        if (itinerary.length === 0) {
            alert("Please select at least one location.");
            return;
        }

        const ids = itinerary.map(s => s.id).join(",");
        router.push(`/itinerary?ids=${ids}`);

        // Reset state so planner closes
        setItinerary([]);
    };

    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section - Premium Redesign */}
            <section className="relative h-[85vh] min-h-[700px] w-full overflow-hidden bg-zinc-950">
                {/* 1. Dynamic Mesh Gradient & Backdrop */}
                <div className="absolute inset-0 z-0">
                    {heroData.image && heroData.image !== "" ? (
                        <>
                            <Image
                                src={heroData.image}
                                alt="Hero Background"
                                fill
                                className="object-cover opacity-40 scale-105 transition-transform duration-[20000ms] hover:scale-100"
                                priority
                            />
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-transparent to-secondary/30 mix-blend-overlay" />
                        </>
                    ) : (
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.15)_0%,rgba(0,0,0,0)_50%)]" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />

                    {/* Animated Decorative Blobs */}
                    <div className="absolute top-[10%] left-[15%] h-96 w-96 rounded-full bg-primary/20 blur-[120px] animate-pulse" />
                    <div className="absolute bottom-[20%] right-[10%] h-[500px] w-[500px] rounded-full bg-secondary/10 blur-[150px] animate-pulse" style={{ animationDelay: '2s' }} />
                </div>

                <div className="container relative z-10 mx-auto flex h-full flex-col items-center justify-center px-4 pt-20 text-center">
                    {/* Contextual Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-6 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-md"
                    >
                        <span className="flex h-2 w-2 rounded-full bg-primary animate-ping" />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-300">Hyper-Local Discovery</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="max-w-4xl font-display text-6xl font-black tracking-tighter text-white sm:text-8xl lg:text-9xl"
                    >
                        {heroData.title.split(' ').map((word, i) => (
                            <span key={i} className={i === 2 ? "text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary" : ""}>
                                {word}{" "}
                            </span>
                        ))}
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="mt-8 max-w-2xl text-lg font-medium text-zinc-400 sm:text-2xl leading-relaxed"
                    >
                        {heroData.tagline}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.5 }}
                        className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-6"
                    >
                        {/* Primary Action */}
                        <button
                            onClick={handleSurpriseMe}
                            className="group relative flex items-center gap-3 rounded-[2rem] bg-white px-10 py-5 text-lg font-black text-zinc-950 transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(255,255,255,0.15)]"
                        >
                            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                <Zap className="h-5 w-5 fill-current" />
                            </div>
                            SURPRISE ME
                            <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                        </button>

                        {/* Secondary Action */}
                        <button
                            onClick={() => document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth' })}
                            className="group flex items-center gap-3 rounded-[2rem] border border-white/20 bg-white/5 px-10 py-4 text-lg font-bold text-white backdrop-blur-xl transition-all hover:bg-white/10"
                        >
                            Explore Gems
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition-transform group-hover:rotate-45">
                                <ArrowUpRight className="h-4 w-4" />
                            </div>
                        </button>
                    </motion.div>

                    {/* Scroll Indicator */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1, duration: 1 }}
                        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer opacity-40 hover:opacity-100 transition-opacity"
                        onClick={() => document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                        <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Scroll to Explore</span>
                        <motion.div
                            animate={{ y: [0, 8, 0] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                        >
                            <ChevronDown className="h-5 w-5 text-white" />
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Explorer & Preview Section */}
            <section id="explore" className="relative flex-1 bg-white py-24 dark:bg-zinc-950">
                {/* Background Decors */}
                <div className="absolute inset-0 z-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
                    style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
                <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-zinc-50 to-transparent dark:from-zinc-900/50" />

                <div className="container relative z-10 mx-auto px-4">
                    <div className="flex flex-col gap-12">
                        <div className="flex flex-col items-center text-center">
                            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary">
                                Exploration
                            </span>
                            <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
                                {selectedCity ? `Discovering ${selectedCity}` : "Discover Near You"}
                            </h2>
                            <p className="mt-4 max-w-xl text-lg text-zinc-500 dark:text-zinc-400">
                                {selectedCity ? `Exploring hidden gems in ${selectedCity}` : "Please select a city or check out our featured picks below."}
                            </p>

                            {/* Understandable Surprise Me Trigger */}
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={handleSurpriseMe}
                                className="mt-8 flex items-center gap-3 rounded-2xl bg-gradient-to-r from-primary/10 to-secondary/10 px-6 py-3 ring-1 ring-primary/20 hover:ring-primary/40 transition-all group"
                            >
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm dark:bg-zinc-800">
                                    <Sparkles className="h-5 w-5 text-primary animate-pulse" />
                                </div>
                                <div className="flex flex-col items-start leading-tight">
                                    <span className="text-sm font-black uppercase tracking-widest text-zinc-900 dark:text-white">Feeling Lucky?</span>
                                    <span className="text-xs font-medium text-zinc-500">Show me a random hidden gem</span>
                                </div>
                                <ChevronRight className="ml-2 h-4 w-4 text-zinc-300 group-hover:translate-x-1 transition-transform" />
                            </motion.button>
                        </div>

                        {/* Single-Row Polished Explorer Bar */}
                        <div className="mx-auto w-full max-w-7xl px-4">
                            <div className="relative group">
                                <div className="absolute -inset-1 bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 rounded-[2.5rem] blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
                                <div className="relative flex flex-col lg:flex-row items-center gap-1 p-2 rounded-[2.5rem] bg-white dark:bg-zinc-900 shadow-[0_8px_40px_rgba(0,0,0,0.04)] ring-1 ring-zinc-200/50 dark:ring-zinc-800">

                                    {/* 1. Search & City */}
                                    <div className="flex flex-[2] items-center gap-0 w-full lg:w-auto">
                                        <div className="relative flex-[1.5] flex items-center">
                                            <Search className="absolute left-6 h-4 w-4 text-zinc-400" />
                                            <input
                                                type="text"
                                                placeholder="Adventure name..."
                                                value={searchQuery}
                                                onChange={(e) => setSearchQuery(e.target.value)}
                                                className="w-full bg-transparent py-4 pl-14 pr-4 text-sm font-medium text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-0 dark:text-white"
                                            />
                                        </div>
                                        <div className="w-px h-8 bg-zinc-100 dark:bg-zinc-800" />
                                        <CitySelector
                                            cities={cities}
                                            selectedCity={selectedCity}
                                            onCityChange={handleCityChange}
                                        />
                                    </div>

                                    <div className="hidden lg:block w-px h-10 bg-zinc-200 dark:bg-zinc-800 mx-1" />

                                    {/* 2. Categories (High Efficiency Track) */}
                                    <div className="flex flex-[2] items-center gap-1 p-1 bg-zinc-50 dark:bg-zinc-950 rounded-3xl ring-1 ring-zinc-100 dark:ring-zinc-900 overflow-x-auto no-scrollbar max-w-full">
                                        <motion.button
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            onClick={() => setSelectedCategory("All")}
                                            className={cn(
                                                "whitespace-nowrap rounded-2xl px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all",
                                                selectedCategory === "All"
                                                    ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-white"
                                                    : "text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
                                            )}
                                        >
                                            All
                                        </motion.button>
                                        {categories.map((cat) => (
                                            <motion.button
                                                whileHover={{ scale: 1.02 }}
                                                whileTap={{ scale: 0.98 }}
                                                key={cat.label}
                                                onClick={() => setSelectedCategory(cat.label)}
                                                className={cn(
                                                    "flex items-center gap-2 whitespace-nowrap rounded-2xl px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all",
                                                    selectedCategory === cat.label
                                                        ? "bg-white text-primary shadow-sm dark:bg-zinc-800"
                                                        : "text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
                                                )}
                                            >
                                                <cat.icon className={cn("h-3 w-3", selectedCategory === cat.label ? "text-primary" : "text-zinc-400/50")} />
                                                {cat.label}
                                            </motion.button>
                                        ))}
                                    </div>

                                    {/* 3. Actions (Clear Filters) */}
                                    <div className="flex items-center justify-end px-2">
                                        {(selectedCategory !== "All" || searchQuery !== "") && (
                                            <motion.button
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                onClick={() => { setSelectedCategory("All"); setSearchQuery(""); }}
                                                className="p-2.5 rounded-full bg-red-50 text-red-500 hover:bg-red-100 transition-colors"
                                                title="Clear all filters"
                                            >
                                                <Zap className="h-4 w-4" />
                                            </motion.button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {selectedCity ? (
                        <>
                            <div className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                                <AnimatePresence mode="popLayout">
                                    {filteredSpots.map((spot) => (
                                        <motion.div
                                            key={spot.id}
                                            layout
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            transition={{ duration: 0.3 }}
                                            className="h-full"
                                        >
                                            <div className="relative h-full">
                                                <SpotCard spot={spot} onClick={setSelectedSpot} />
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        addToItinerary(spot);
                                                    }}
                                                    className={cn(
                                                        "absolute bottom-6 right-6 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-primary shadow-xl ring-1 ring-zinc-100 transition-all active:scale-95 dark:bg-zinc-800 dark:ring-zinc-700",
                                                        "lg:opacity-0 lg:translate-y-2 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 lg:hover:scale-110",
                                                        "opacity-100 translate-y-0 scale-100" // Visible on mobile by default
                                                    )}
                                                    style={{ transitionDelay: '50ms' }}
                                                >
                                                    <Plus className="h-5 w-5" />
                                                </button>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>

                            {filteredSpots.length === 0 && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="py-32 text-center"
                                >
                                    <div className="inline-flex h-24 w-24 items-center justify-center rounded-full bg-zinc-50 dark:bg-zinc-900">
                                        <Compass className="h-10 w-10 text-zinc-300" />
                                    </div>
                                    <h3 className="mt-6 text-xl font-bold text-zinc-900 dark:text-white">No spots match your criteria</h3>
                                    <p className="mt-2 text-zinc-500 dark:text-zinc-400">Try adjusting your filters or search terms.</p>
                                    <button
                                        onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }}
                                        className="mt-8 text-sm font-bold text-primary hover:underline"
                                    >
                                        Clear all filters
                                    </button>
                                </motion.div>
                            )}
                        </>
                    ) : (
                        <div className="mt-20 flex flex-col items-center">
                            <div className="flex w-full items-center justify-between mb-12">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                                        <Compass className="h-5 w-5" />
                                    </div>
                                    <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900 dark:text-white">Featured Gems</h3>
                                </div>
                                <p className="text-sm font-medium text-zinc-500">Pick a city to see all hidden secrets</p>
                            </div>

                            <div className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                                <AnimatePresence mode="popLayout">
                                    {featuredSpots.map((spot) => (
                                        <motion.div
                                            key={spot.id}
                                            layout
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.9 }}
                                            transition={{ duration: 0.3 }}
                                            className="h-full"
                                        >
                                            <div className="relative h-full">
                                                <SpotCard spot={spot} onClick={setSelectedSpot} />
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        addToItinerary(spot);
                                                    }}
                                                    className="absolute bottom-6 right-6 z-10 flex h-10 w-10 translate-y-2 opacity-0 items-center justify-center rounded-full bg-white text-primary shadow-xl ring-1 ring-zinc-100 transition-all group-hover:translate-y-0 group-hover:opacity-100 hover:scale-110 active:scale-95 dark:bg-zinc-800 dark:ring-zinc-700"
                                                >
                                                    <Plus className="h-5 w-5" />
                                                </button>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>

                            {featuredSpots.length === 0 && (
                                <div className="mt-12 flex flex-col items-center justify-center text-center opacity-50 py-20 bg-zinc-50 dark:bg-zinc-900/50 rounded-[3rem] w-full border border-dashed border-zinc-200 dark:border-zinc-800">
                                    <MapPin className="h-12 w-12 text-zinc-400 mb-4" />
                                    <h3 className="text-xl font-bold text-zinc-500 dark:text-zinc-400">Waiting for Selection</h3>
                                    <p className="mt-2 text-zinc-400 dark:text-zinc-500">Start by picking a city from the dropdown</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </section>

            {/* Itinerary Section - Redesigned */}
            <AnimatePresence>
                {itinerary.length > 0 && (
                    <motion.section
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 100, opacity: 0 }}
                        className="fixed bottom-0 left-0 right-0 z-50 p-4 sm:p-8"
                    >
                        <div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-zinc-900/90 shadow-2xl backdrop-blur-xl ring-1 ring-white/10 dark:bg-black/80">
                            <div className="flex items-center justify-between border-b border-white/5 px-8 py-4">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary/20 text-secondary">
                                        <MapIcon className="h-4 w-4" />
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-bold text-white">Adventure Planner</h3>
                                        <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-black">{itinerary.length} / 10 Selected</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setItinerary([])}
                                    className="rounded-full bg-white/5 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:bg-white/10 hover:text-white transition-all"
                                >
                                    Reset
                                </button>
                            </div>

                            <div className="px-8 py-6">
                                <div className="flex items-center gap-6 overflow-x-auto pb-2 scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                                    {itinerary.map((spot, index) => (
                                        <div key={spot.id} className="flex shrink-0 items-center gap-6">
                                            {index > 0 && <ChevronRight className="h-5 w-5 text-zinc-700" />}
                                            <div className="group relative h-24 w-24 overflow-hidden rounded-2xl ring-2 ring-white/5 transition-all hover:ring-primary">
                                                <Image src={spot.image} alt={spot.name} fill className="object-cover" />
                                                <button
                                                    onClick={() => removeFromItinerary(spot.id)}
                                                    className="absolute top-1 right-1 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 scale-0 text-white transition-all group-hover:scale-100"
                                                >
                                                    <X className="h-3 w-3" />
                                                </button>
                                                <div className="absolute inset-x-0 bottom-0 bg-black/60 px-2 py-1 text-center text-[9px] font-black uppercase tracking-tighter text-white backdrop-blur-[4px]">
                                                    {spot.travelTime}
                                                </div>
                                            </div>
                                        </div>
                                    ))}

                                    <div className="ml-auto pl-8">
                                        <button
                                            onClick={generatePlan}
                                            className="flex h-24 flex-col items-center justify-center gap-2 rounded-2xl bg-primary px-10 text-white shadow-xl shadow-primary/20 transition-all hover:scale-105 active:scale-95"
                                        >
                                            <Zap className="h-6 w-6" />
                                            <span className="text-xs font-black uppercase tracking-widest">Generate Plan</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.section>
                )}
            </AnimatePresence>
            <SpotDetailModal spot={selectedSpot} onClose={() => setSelectedSpot(null)} />
        </div>
    );
}
