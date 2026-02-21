"use client";

import { Send } from "lucide-react";
import { motion } from "framer-motion";

export function Newsletter() {
    return (
        <section className="py-24">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="relative overflow-hidden rounded-[3rem] bg-zinc-900 px-8 py-16 text-center text-white sm:px-16 sm:py-24"
                >
                    {/* Background effects */}
                    <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-primary/20 blur-[100px]" />
                    <div className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-secondary/20 blur-[100px]" />

                    <div className="relative z-10 mx-auto max-w-2xl">
                        <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                            Join the <span className="text-primary text-gradient">Explorer Club</span>
                        </h2>
                        <p className="mt-6 text-lg text-zinc-400">
                            Get weekly updates on the freshest hidden gems and secret events in your city. No spam, just pure discovery.
                        </p>

                        <form className="mt-10 flex flex-col gap-4 sm:flex-row" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 rounded-2xl border-none bg-white/10 px-6 py-4 text-white placeholder-zinc-500 backdrop-blur-md focus:ring-2 focus:ring-primary"
                            />
                            <button className="flex items-center justify-center gap-2 rounded-2xl bg-primary px-8 py-4 font-bold transition-transform hover:scale-105 active:scale-95">
                                Subscribe
                                <Send className="h-5 w-5" />
                            </button>
                        </form>
                        <p className="mt-4 text-xs text-zinc-500">
                            By subscribing, you agree to our Privacy Policy and Terms of Service.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
