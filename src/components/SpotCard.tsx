"use client";

import Image from "next/image";
import { Clock, Star, MapPin, ArrowUpRight, Wallet, Timer } from "lucide-react";
import { Spot } from "@/data/mockSpots";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface SpotCardProps {
    spot: Spot;
    onClick: (spot: Spot) => void;
}

export function SpotCard({ spot, onClick }: SpotCardProps) {
    return (
        <motion.div
            layout
            onClick={() => onClick(spot)}
            className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl bg-white shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] ring-1 ring-zinc-200/50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] hover:ring-primary/30 dark:bg-zinc-900 dark:ring-zinc-800 dark:shadow-none dark:hover:ring-primary/40"
        >
            {/* Image Container with fixed Aspect Ratio */}
            <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                    src={spot.image}
                    alt={spot.name}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Category & Budget Overlay */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                    <span className="w-fit rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md ring-1 ring-white/30">
                        {spot.category}
                    </span>
                    {spot.budget && (
                        <div className="flex w-fit items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-black text-zinc-900 shadow-sm">
                            <Wallet className="h-3 w-3" />
                            {spot.budget}
                        </div>
                    )}
                </div>

                {/* Hover Arrow Overlay */}
                <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-50 opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-primary shadow-xl">
                        <ArrowUpRight className="h-6 w-6" />
                    </div>
                </div>
            </div>

            {/* Content Container */}
            <div className="flex flex-1 flex-col p-5">
                <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-secondary">
                        <MapPin className="h-3 w-3" />
                        <span>{spot.city || "Local Gem"}</span>
                    </div>
                    <div className="flex items-center gap-1 rounded-full bg-accent/10 px-2 py-0.5 text-[11px] font-black text-accent">
                        <Star className="h-3 w-3 fill-accent" />
                        <span>{spot.rating}</span>
                    </div>
                </div>

                <h3 className="text-lg font-bold leading-snug text-zinc-900 transition-colors group-hover:text-primary dark:text-white">
                    {spot.name}
                </h3>

                <p className="mt-2.5 line-clamp-2 flex-1 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {spot.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4 dark:border-zinc-800">
                    <div className="flex flex-col gap-1.5">
                        <div className="flex items-center gap-2 text-[10px] font-semibold text-zinc-500 dark:text-zinc-400">
                            <Clock className="h-3 w-3 text-zinc-400" />
                            <span>Reach in {spot.travelTime}</span>
                        </div>
                        {spot.duration && (
                            <div className="flex items-center gap-2 text-[10px] font-semibold text-zinc-600 dark:text-zinc-300">
                                <Timer className="h-3 w-3 text-primary" />
                                <span>Stay for {spot.duration}</span>
                            </div>
                        )}
                    </div>
                    <div className="flex items-center gap-1 text-[11px] font-bold text-primary transition-all group-hover:gap-2">
                        Explore
                        <ArrowUpRight className="h-3 w-3" />
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
