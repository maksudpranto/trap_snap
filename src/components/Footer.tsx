"use client";

import { Camera, Github, Instagram, Twitter } from "lucide-react";

export function Footer() {
    return (
        <footer className="border-t border-zinc-200 bg-white py-12 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="container mx-auto px-4">
                <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
                    <div className="flex items-center gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-lg shadow-primary/20">
                            <Camera className="h-6 w-6" />
                        </div>
                        <span className="text-xl font-bold tracking-tight text-dark dark:text-white">TripSnap</span>
                    </div>

                    <div className="flex gap-8 text-sm font-medium text-light dark:text-zinc-400">
                        <a href="#" className="transition-colors hover:text-primary">About</a>
                        <a href="#" className="transition-colors hover:text-primary">Privacy</a>
                        <a href="#" className="transition-colors hover:text-primary">Terms</a>
                        <a href="#" className="transition-colors hover:text-primary">Contact</a>
                    </div>

                    <div className="flex gap-4">
                        <a href="#" className="rounded-full bg-zinc-100 p-2 text-dark transition-all hover:bg-primary hover:text-white dark:bg-zinc-800 dark:text-white">
                            <Twitter className="h-5 w-5" />
                        </a>
                        <a href="#" className="rounded-full bg-zinc-100 p-2 text-dark transition-all hover:bg-primary hover:text-white dark:bg-zinc-800 dark:text-white">
                            <Instagram className="h-5 w-5" />
                        </a>
                        <a href="#" className="rounded-full bg-zinc-100 p-2 text-dark transition-all hover:bg-primary hover:text-white dark:bg-zinc-800 dark:text-white">
                            <Github className="h-5 w-5" />
                        </a>
                    </div>
                </div>

                <div className="mt-12 text-center text-sm text-light dark:text-zinc-500">
                    © {new Date().getFullYear()} TripSnap. Built for modern explorers.
                </div>
            </div>
        </footer>
    );
}
