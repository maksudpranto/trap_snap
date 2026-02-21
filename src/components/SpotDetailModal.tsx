"use client";

import Image from "next/image";
import { X, Clock, Star, MapPin, Share2 } from "lucide-react";
import { Spot } from "@/data/mockSpots";
import { motion, AnimatePresence } from "framer-motion";

interface SpotDetailModalProps {
    spot: Spot | null;
    onClose: () => void;
}

export function SpotDetailModal({ spot, onClose }: SpotDetailModalProps) {
    if (!spot) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                />

                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl dark:bg-zinc-900"
                >
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 z-10 rounded-full bg-black/20 p-2 text-white transition-colors hover:bg-black/40 backdrop-blur-md"
                    >
                        <X className="h-6 w-6" />
                    </button>

                    <div className="relative h-64 sm:h-80 w-full">
                        <Image
                            src={spot.image}
                            alt={spot.name}
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white dark:from-zinc-900 to-transparent" />
                    </div>

                    <div className="relative -mt-10 px-6 pb-8 sm:px-10">
                        <div className="inline-block rounded-full bg-primary px-4 py-1 text-sm font-bold text-white shadow-lg">
                            {spot.category}
                        </div>

                        <h2 className="mt-4 text-3xl font-extrabold text-dark dark:text-white sm:text-4xl">
                            {spot.name}
                        </h2>

                        <div className="mt-4 flex flex-wrap items-center gap-6 text-light dark:text-zinc-400">
                            <div className="flex items-center gap-2">
                                <Clock className="h-5 w-5 text-secondary" />
                                <span className="font-medium text-dark dark:text-zinc-200">{spot.travelTime} away</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Star className="h-5 w-5 fill-accent text-accent" />
                                <span className="font-medium text-dark dark:text-zinc-200">{spot.rating} Rating</span>
                            </div>
                        </div>

                        <p className="mt-6 text-lg leading-relaxed text-light dark:text-zinc-400">
                            {spot.description}
                        </p>

                        <div className="mt-8 flex flex-col sm:flex-row gap-4">
                            <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary py-4 font-bold text-white transition-transform active:scale-95 hover:bg-primary/90 shadow-lg shadow-primary/20">
                                <MapPin className="h-5 w-5" />
                                Get Directions
                            </button>
                            <button className="flex items-center justify-center gap-2 rounded-xl border-2 border-zinc-200 dark:border-zinc-800 py-4 px-6 font-bold text-dark dark:text-white transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800">
                                <Share2 className="h-5 w-5" />
                                Share
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
