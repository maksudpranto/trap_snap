"use client";

import { MapPin, CheckCircle2, Camera } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
    {
        title: "Discover",
        description: "Open TripSnap to see hidden gems right where you are.",
        icon: MapPin,
        color: "bg-blue-500",
    },
    {
        title: "Choose",
        description: "Pick a spot that fits your mood: Food, Culture, or Nature.",
        icon: CheckCircle2,
        color: "bg-secondary",
    },
    {
        title: "Snap",
        description: "Visit the spot, enjoy the moment, and snap a memory.",
        icon: Camera,
        color: "bg-primary",
    },
];

export function HowItWorks() {
    return (
        <section className="bg-white py-24 dark:bg-zinc-900">
            <div className="container mx-auto px-4">
                <div className="text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-dark dark:text-white sm:text-4xl">
                        How It Works
                    </h2>
                    <p className="mt-4 text-lg text-light dark:text-zinc-400">
                        Three simple steps to your next urban adventure.
                    </p>
                </div>

                <div className="mt-20 grid grid-cols-1 gap-12 md:grid-cols-3">
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="relative flex flex-col items-center text-center"
                        >
                            <div className={`flex h-20 w-20 items-center justify-center rounded-3xl ${step.color} text-white shadow-xl shadow-${step.color.split('-')[1]}/20`}>
                                <step.icon className="h-10 w-10" />
                            </div>
                            <h3 className="mt-8 text-xl font-bold text-dark dark:text-white">{step.title}</h3>
                            <p className="mt-4 text-light dark:text-zinc-400 leading-relaxed">
                                {step.description}
                            </p>

                            {index < steps.length - 1 && (
                                <div className="absolute top-10 left-[60%] hidden w-full border-t-2 border-dashed border-zinc-100 dark:border-zinc-800 md:block" />
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
