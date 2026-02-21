"use client";

import { useRouter } from "next/navigation";
import { ItineraryPreview } from "./ItineraryPreview";

interface ItineraryClientWrapperProps {
    plan: any;
}

export function ItineraryClientWrapper({ plan }: ItineraryClientWrapperProps) {
    const router = useRouter();

    const handleBack = () => {
        router.push("/");
    };

    return (
        <ItineraryPreview
            plan={plan}
            onBack={handleBack}
        />
    );
}
