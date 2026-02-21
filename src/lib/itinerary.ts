import { Spot } from "@/data/mockSpots";

export function formatTime(totalMinutes: number) {
    const hours = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    return `${displayHours}:${mins.toString().padStart(2, '0')} ${ampm}`;
}

export function generateItinerarySchedule(itinerary: Spot[]) {
    const startHour = 10;
    const startMin = 0;
    let currentTotalMinutes = startHour * 60 + startMin;

    const schedule = itinerary.map((spot, index) => {
        const start = formatTime(currentTotalMinutes);
        const visitDuration = 60; // 1 hour
        currentTotalMinutes += visitDuration;
        const end = formatTime(currentTotalMinutes);

        let travelToNext = undefined;
        if (index < itinerary.length - 1) {
            const buffer = 20; // 20 mins travel
            const travelStart = end;
            currentTotalMinutes += buffer;
            const travelEnd = formatTime(currentTotalMinutes);
            travelToNext = `${travelStart} – ${travelEnd}`;
        }

        return { spot, start, end, travelToNext };
    });

    return {
        startTime: "10:00 AM",
        schedule
    };
}
