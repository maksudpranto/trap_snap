"use client";

import { motion } from "framer-motion";
import { Clock, MapPin, Navigation, Calendar, Share2, Download, ArrowLeft, Printer } from "lucide-react";
import Image from "next/image";
import { Spot } from "@/data/mockSpots";

interface ScheduleItem {
    spot: Spot;
    start: string;
    end: string;
    travelToNext?: string;
}

interface ItineraryPreviewProps {
    plan: {
        startTime: string;
        schedule: ScheduleItem[];
    };
    onBack: () => void;
}

export function ItineraryPreview({ plan, onBack }: ItineraryPreviewProps) {
    return (
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="container mx-auto px-4 py-12"
        >
            <div className="flex flex-col gap-8">
                {/* Header Actions */}
                <div className="flex items-center justify-between">
                    <button
                        onClick={onBack}
                        className="group flex items-center gap-2 text-sm font-bold text-zinc-500 transition-colors hover:text-primary"
                    >
                        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                        Back to exploration
                    </button>

                    <div className="flex gap-3">
                        <button className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-xs font-bold text-zinc-600 transition-all hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                            <Printer className="h-4 w-4" />
                            Print Plan
                        </button>
                        <button className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-xs font-bold text-white shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95">
                            <Share2 className="h-4 w-4" />
                            Share
                        </button>
                    </div>
                </div>

                {/* Hero Preview Card */}
                <div className="relative overflow-hidden rounded-[2.5rem] bg-zinc-900 p-8 shadow-2xl md:p-12">
                    <div className="absolute inset-0 opacity-40">
                        <Image
                            src={plan.schedule[0].spot.image}
                            alt="Trip Cover"
                            fill
                            className="object-cover blur-sm scale-110"
                        />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-r from-zinc-900 via-zinc-900/80 to-transparent" />

                    <div className="relative z-10 max-w-xl">
                        <div className="flex items-center gap-3">
                            <span className="rounded-full bg-primary/20 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-primary backdrop-blur-md ring-1 ring-primary/30">
                                Itinerary Generated
                            </span>
                        </div>
                        <h2 className="mt-6 text-4xl font-black tracking-tight text-white md:text-5xl">
                            Your Tailored Day Trip
                        </h2>
                        <p className="mt-4 text-lg text-zinc-300">
                            A curated journey through {plan.schedule.length} hidden gems, starting from {plan.startTime}.
                            Buckle up for an authentic local experience.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-6">
                            <div className="flex items-center gap-2 text-sm font-bold text-white">
                                <Calendar className="h-4 w-4 text-primary" />
                                Today
                            </div>
                            <div className="flex items-center gap-2 text-sm font-bold text-white">
                                <Clock className="h-4 w-4 text-primary" />
                                {plan.schedule.length} Stops
                            </div>
                            <div className="flex items-center gap-2 text-sm font-bold text-white">
                                <MapPin className="h-4 w-4 text-primary" />
                                {plan.schedule[0].spot.city || "Urban Exploration"}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Timeline Grid */}
                <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-3">
                    {/* Left: Detailed Timeline (2 columns) */}
                    <div className="lg:col-span-2 space-y-12">
                        <div className="relative">
                            <div className="absolute left-[2.25rem] top-8 bottom-8 w-px bg-zinc-200 dark:bg-zinc-800" />

                            <div className="space-y-12">
                                {plan.schedule.map((item, index) => (
                                    <motion.div
                                        key={item.spot.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        className="relative flex gap-8"
                                    >
                                        {/* Marker */}
                                        <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white shadow-xl ring-4 ring-zinc-50 dark:bg-zinc-800 dark:ring-zinc-900">
                                            <span className="text-sm font-black text-primary">{index + 1}</span>
                                        </div>

                                        <div className="flex-1 rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-zinc-100 transition-all hover:shadow-md dark:bg-zinc-900 dark:ring-zinc-800">
                                            <div className="flex flex-col gap-6 md:flex-row">
                                                <div className="relative h-40 w-full shrink-0 overflow-hidden rounded-2xl md:h-32 md:w-32">
                                                    <Image src={item.spot.image} alt={item.spot.name} fill className="object-cover" />
                                                </div>

                                                <div className="flex-1">
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-xs font-black uppercase tracking-widest text-primary">
                                                            {item.start} – {item.end}
                                                        </span>
                                                        <div className="flex items-center gap-1 rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-bold dark:bg-zinc-800">
                                                            {item.spot.category}
                                                        </div>
                                                    </div>

                                                    <h3 className="mt-2 text-xl font-bold text-zinc-900 dark:text-white">
                                                        {item.spot.name}
                                                    </h3>
                                                    <p className="mt-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                                                        {item.spot.description}
                                                    </p>

                                                    <div className="mt-4 flex items-center gap-4">
                                                        <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-400">
                                                            <Clock className="h-3.5 w-3.5" />
                                                            1h visit
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {item.travelToNext && (
                                                <div className="mt-8 flex items-center gap-4 rounded-2xl bg-zinc-50 px-5 py-3 dark:bg-zinc-800/40">
                                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                                                        <Navigation className="h-4 w-4 rotate-45" />
                                                    </div>
                                                    <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400">
                                                        Next stop travel break: <span className="text-zinc-900 dark:text-white">{item.travelToNext}</span> (20 mins)
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right: Summary / Map Card (1 column) */}
                    <div className="space-y-6">
                        <div className="sticky top-24 rounded-[2rem] bg-zinc-50 p-8 dark:bg-zinc-900/50">
                            <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Plan Summary</h3>

                            <div className="mt-6 space-y-4">
                                <div className="flex justify-between text-sm">
                                    <span className="font-medium text-zinc-500">Total Duration</span>
                                    <span className="font-bold text-zinc-900 dark:text-white">~6.5 hours</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="font-medium text-zinc-500">Total Spots</span>
                                    <span className="font-bold text-zinc-900 dark:text-white">{plan.schedule.length} Places</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="font-medium text-zinc-500">Distance</span>
                                    <span className="font-bold text-zinc-900 dark:text-white">Local Gems Area</span>
                                </div>
                            </div>

                            <div className="mt-8 overflow-hidden rounded-2xl bg-zinc-200 dark:bg-zinc-800 aspect-square relative">
                                {/* Placeholder for Map UI */}
                                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                                    <MapPin className="h-8 w-8 text-primary mb-2" />
                                    <p className="text-xs font-bold text-zinc-600 dark:text-zinc-400 uppercase tracking-widest leading-relaxed">
                                        Map Preview <br /> Coming Soon
                                    </p>
                                </div>
                            </div>

                            <button className="mt-8 w-full rounded-2xl bg-zinc-900 py-4 text-sm font-bold text-white transition-all hover:bg-zinc-800 dark:bg-white dark:text-black">
                                Download PDF
                            </button>
                            <button className="mt-3 w-full rounded-2xl border border-zinc-200 py-4 text-sm font-bold text-zinc-600 transition-all hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-400">
                                Share with Friends
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </motion.section>
    );
}
