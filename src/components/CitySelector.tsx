"use client";

import { useState, useRef, useEffect } from "react";
import { MapPin, ChevronDown, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface CitySelectorProps {
    cities: string[];
    selectedCity: string;
    onCityChange: (city: string) => void;
}

export function CitySelector({ cities, selectedCity, onCityChange }: CitySelectorProps) {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // Close when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className="relative flex-1 min-w-[200px]" ref={containerRef}>
            {/* Trigger Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                    "flex w-full items-center gap-4 bg-transparent py-5 pl-6 pr-4 text-sm transition-all duration-300",
                    "focus:outline-none group"
                )}
            >
                <div className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl transition-all duration-300",
                    isOpen ? "bg-primary text-white scale-110 shadow-lg shadow-primary/20" : "bg-primary/10 text-primary"
                )}>
                    <MapPin className="h-5 w-5" />
                </div>

                <span className={cn(
                    "text-base font-bold transition-colors whitespace-nowrap",
                    selectedCity ? "text-zinc-900 dark:text-white" : "text-zinc-400 group-hover:text-zinc-600 dark:group-hover:text-zinc-300"
                )}>
                    {selectedCity || "Select City"}
                </span>

                <ChevronDown className={cn(
                    "ml-auto h-5 w-5 text-zinc-300 transition-transform duration-300 group-hover:text-zinc-500",
                    isOpen && "rotate-180 text-primary"
                )} />
            </button>

            {/* Dropdown Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="absolute left-0 top-full z-[100] mt-4 min-w-[280px] overflow-hidden rounded-[1.5rem] border border-zinc-200/50 bg-white/95 p-2 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.15)] backdrop-blur-3xl dark:border-zinc-800/50 dark:bg-zinc-900/95"
                    >
                        <div className="flex flex-col gap-1 max-h-[400px] overflow-y-auto no-scrollbar">
                            <button
                                onClick={() => {
                                    onCityChange("");
                                    setIsOpen(false);
                                }}
                                className={cn(
                                    "flex items-center justify-between rounded-xl px-5 py-4 text-sm font-bold transition-all",
                                    selectedCity === ""
                                        ? "bg-primary text-white shadow-lg shadow-primary/25"
                                        : "text-zinc-600 hover:bg-zinc-50 hover:text-primary dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
                                )}
                            >
                                All Cities
                                {selectedCity === "" && (
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                    >
                                        <Check className="h-4 w-4" />
                                    </motion.div>
                                )}
                            </button>
                            {cities.map((city) => {
                                const isSelected = city === selectedCity;
                                return (
                                    <button
                                        key={city}
                                        onClick={() => {
                                            onCityChange(city);
                                            setIsOpen(false);
                                        }}
                                        className={cn(
                                            "flex items-center justify-between rounded-xl px-5 py-4 text-sm font-bold transition-all",
                                            isSelected
                                                ? "bg-primary text-white shadow-lg shadow-primary/25"
                                                : "text-zinc-600 hover:bg-zinc-50 hover:text-primary dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
                                        )}
                                    >
                                        {city}
                                        {isSelected && (
                                            <motion.div
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                            >
                                                <Check className="h-4 w-4" />
                                            </motion.div>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
