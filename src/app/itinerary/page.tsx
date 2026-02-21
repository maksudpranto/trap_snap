import { getFormattedSpots } from "@/lib/data";
import { generateItinerarySchedule } from "@/lib/itinerary";
import { ItineraryPreview } from "@/components/ItineraryPreview";
import { Footer } from "@/components/Footer";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ItineraryClientWrapper } from "@/components/ItineraryClientWrapper";

interface PageProps {
    searchParams: Promise<{ ids?: string }>;
}

export default async function ItineraryPage({ searchParams }: PageProps) {
    const { ids } = await searchParams;

    if (!ids) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center p-4 text-center">
                <h1 className="text-2xl font-bold">No spots selected</h1>
                <p className="mt-2 text-zinc-500">Please go back and select some spots to generate an itinerary.</p>
                <Link href="/" className="mt-6 flex items-center gap-2 text-primary hover:underline">
                    <ArrowLeft className="h-4 w-4" />
                    Back to exploration
                </Link>
            </div>
        );
    }

    const spotIds = ids.split(",");
    const { formattedSpots } = await getFormattedSpots();

    const selectedSpots = spotIds
        .map(id => formattedSpots.find(s => s.id === id))
        .filter((s): s is NonNullable<typeof s> => !!s);

    if (selectedSpots.length === 0) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center p-4 text-center">
                <h1 className="text-2xl font-bold">Spots not found</h1>
                <p className="mt-2 text-zinc-500">The spots you selected could not be found.</p>
                <Link href="/" className="mt-6 flex items-center gap-2 text-primary hover:underline">
                    <ArrowLeft className="h-4 w-4" />
                    Back to exploration
                </Link>
            </div>
        );
    }

    const plan = generateItinerarySchedule(selectedSpots);

    return (
        <div className="flex min-h-screen flex-col">
            <main className="flex-1">
                <div className="bg-zinc-50 dark:bg-zinc-950 min-h-screen">
                    <ItineraryClientWrapper plan={plan} />
                </div>
            </main>
            <Footer />
        </div>
    );
}
