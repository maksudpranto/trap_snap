import { reader } from "@/lib/keystatic";
import { Spot } from "@/data/mockSpots";

export async function getFormattedSpots() {
    const [spots, citiesData] = await Promise.all([
        reader.collections.spots.all(),
        reader.collections.cities.all(),
    ]);

    // Create a mapping of city slugs to names
    const cityMap = new Map(citiesData.map(c => [c.slug, c.entry.name || c.slug]));

    const formattedSpots: (Spot & { city?: string })[] = spots.map((spot) => ({
        id: spot.slug,
        name: spot.entry.name || spot.slug,
        city: spot.entry.city ? cityMap.get(spot.entry.city) : undefined,
        image: (spot.entry.image && spot.entry.image !== "") ? spot.entry.image : 'https://images.unsplash.com/photo-1544013583-1d988e44280b?fit=crop&q=80&w=800',
        description: spot.entry.description,
        category: spot.entry.category as any,
        budget: spot.entry.budget,
        duration: spot.entry.duration,
        travelTime: spot.entry.travelTime,
        rating: spot.entry.rating ?? 0,
        location: { lat: 0, lng: 0 },
    }));

    return {
        formattedSpots,
        allCities: citiesData.map(c => c.entry.name || c.slug).sort(),
    };
}
