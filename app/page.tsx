"use client";

import { useState, useRef, useEffect } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import CoffeeCard from "@/app/components/CoffeeCard";
import { shanghaiCoffeeShops } from "@/app/data/coffeeShops";

// Dynamically import map to avoid SSR issues
const CoffeeMap = dynamic(() => import("@/app/components/CoffeeMap"), {
  ssr: false,
  loading: () => <div className="bg-gray-200 rounded-lg flex items-center justify-center">Loading map...</div>,
});

export default function Home() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to selected card
  useEffect(() => {
    if (!selectedId || !cardsContainerRef.current) return;

    const selectedElement = cardsContainerRef.current.querySelector(
      `[data-coffee-id="${selectedId}"]`
    );

    if (selectedElement) {
      selectedElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [selectedId]);

  const handleMarkerClick = (id: number) => {
    setSelectedId(id);
  };

  const handleCardClick = (id: number) => {
    setSelectedId(id);
  };

  return (
    <div className="min-h-screen bg-amber-50">
      {/* Header */}
      <header className="bg-amber-900 text-white px-4 md:px-8 py-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold">Shanghai&apos;s Coffee Map</h1>
            <p className="text-amber-100 text-sm md:text-base mt-1">
              Explore the best coffee shops across Shanghai
            </p>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex flex-col md:flex-row gap-4 p-4 md:p-8 h-[calc(100vh-140px)]">
        {/* Left: Map (Fixed) */}
        <div className="w-full md:w-1/2 h-64 md:h-full rounded-lg overflow-hidden shadow-lg border-4 border-amber-900">
          <CoffeeMap
            coffeeShops={shanghaiCoffeeShops}
            selectedId={selectedId}
            onMarkerClick={handleMarkerClick}
            theme="shanghai"
          />
        </div>

        {/* Right: Coffee Shop Cards (Scrollable) */}
        <div ref={cardsContainerRef} className="w-full md:w-1/2 overflow-y-auto">
          <div className="space-y-4 pr-2">
            {shanghaiCoffeeShops.map((shop) => (
              <div
                key={shop.id}
                data-coffee-id={shop.id}
                onClick={() => handleCardClick(shop.id)}
                className="cursor-pointer transition-transform hover:scale-102"
              >
                <CoffeeCard
                  shop={shop}
                  isSelected={selectedId === shop.id}
                  theme="shanghai"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
