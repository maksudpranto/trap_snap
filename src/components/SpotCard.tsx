"use client";

import Image from "next/image";
import { Clock, Star, MapPin } from "lucide-react";
import { Spot } from "@/data/mockSpots";
import { cn } from "@/lib/utils";

interface SpotCardProps {
    spot: Spot;
    onClick: (spot: Spot) => void;
}

export function SpotCard({ spot, onClick }: SpotCardProps) {
    return (
        <div
            onClick={() => onClick(spot)}
            className="group relative cursor-pointer overflow-hidden rounded-2xl bg-white shadow-md transition-all hover:-translate-y-1 hover:shadow-xl dark:bg-zinc-900"
        >
            <div className="relative h-48 w-full overflow-hidden">
                <Image
                    src={spot.image}
                    alt={spot.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-3 right-3 rounded-full bg-white/90 px-2 py-1 text-xs font-bold text-primary backdrop-blur-sm dark:bg-black/80">
                    {spot.category}
                </div>
            </div>

            <div className="p-4">
                <h3 className="text-lg font-bold text-dark dark:text-white group-hover:text-primary transition-colors">
                    {spot.name}
                </h3>

                <div className="mt-2 flex items-center gap-4 text-sm text-light dark:text-zinc-400">
                    <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4 text-secondary" />
                        <span>{spot.travelTime}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-accent text-accent" />
                        <span>{spot.rating}</span>
                    </div>
                </div>

                <p className="mt-3 line-clamp-2 text-sm text-light dark:text-zinc-400">
                    {spot.description}
                </p>
            </div>
        </div>
    );
}
