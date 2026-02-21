"use client";

import { Zap, ShieldCheck, Map, Heart } from "lucide-react";
import { motion } from "framer-motion";

const iconMap = {
    Map,
    Zap,
    Heart,
    Shield: ShieldCheck,
};

export interface BenefitItem {
    title: string;
    description: string;
    icon: 'Map' | 'Zap' | 'Heart' | 'Shield';
}

export interface BenefitsProps {
    data: {
        title: string;
        description: string;
        image: string | null;
        items: readonly BenefitItem[];
    };
}

export function Benefits({ data }: BenefitsProps) {
    return (
        <section className="bg-zinc-50 py-24 dark:bg-black">
            <div className="container mx-auto px-4">
                <div className="flex flex-col items-center justify-between gap-12 lg:flex-row">
                    <div className="flex-1">
                        <h2 className="text-3xl font-bold tracking-tight text-dark dark:text-white sm:text-4xl">
                            {data.title}
                        </h2>
                        <p className="mt-4 text-lg text-light dark:text-zinc-400">
                            {data.description}
                        </p>

                        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
                            {data.items.map((benefit, index) => {
                                const Icon = iconMap[benefit.icon] || Map;
                                return (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                        className="flex flex-col gap-4"
                                    >
                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-primary shadow-sm dark:bg-zinc-900">
                                            <Icon className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-dark dark:text-white">{benefit.title}</h3>
                                            <p className="mt-1 text-sm text-light dark:text-zinc-400">{benefit.description}</p>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="flex-1 relative">
                        <div className="aspect-square relative overflow-hidden rounded-3xl shadow-2xl">
                            <img
                                src={data.image || "https://images.unsplash.com/photo-1517732359359-51f709b11921?auto=format&fit=crop&q=80&w=800"}
                                alt="Urban Exploration"
                                className="h-full w-full object-cover"
                            />
                            <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
                        </div>
                        {/* Aesthetic flourish */}
                        <div className="absolute -bottom-6 -right-6 h-32 w-32 rounded-3xl bg-secondary opacity-20 blur-2xl" />
                        <div className="absolute -top-6 -left-6 h-32 w-32 rounded-3xl bg-primary opacity-20 blur-2xl" />
                    </div>
                </div>
            </div>
        </section>
    );
}
