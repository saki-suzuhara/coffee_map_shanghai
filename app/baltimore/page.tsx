"use client";

import { useState, useRef, useEffect } from "react";
import dynamic from "next/dynamic";
import CoffeeCard from "@/app/components/CoffeeCard";
import { baltimoreCoffeeShops } from "@/app/data/coffeeShops";

const CoffeeMap = dynamic(() => import("@/app/components/CoffeeMap"), {
  ssr: false,
  loading: () => <div className="bg-slate-200 rounded-lg flex items-center justify-center">Loading map...</div>,
});

export default function BaltimorePage() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);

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
    <div className="min-h-screen bg-slate-50">
      <header className="bg-blue-900 text-white px-4 md:px-8 py-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold">JHU Homewood Campus Dining Map</h1>
            <p className="text-blue-100 text-sm md:text-base mt-1">
              Dining spots around Johns Hopkins University Homewood
            </p>
          </div>
        </div>
      </header>

      <div className="flex flex-col md:flex-row gap-4 p-4 md:p-8 h-[calc(100vh-140px)]">
        <div className="w-full md:w-1/2 h-64 md:h-full rounded-lg overflow-hidden shadow-lg border-4 border-blue-900">
          <CoffeeMap
            coffeeShops={baltimoreCoffeeShops}
            selectedId={selectedId}
            onMarkerClick={handleMarkerClick}
            theme="baltimore"
            center={[39.3272, -76.6215]}
            zoom={14}
          />
        </div>

        <div ref={cardsContainerRef} className="w-full md:w-1/2 overflow-y-auto">
          <div className="space-y-4 pr-2">
            {baltimoreCoffeeShops.map((shop) => (
              <div
                key={shop.id}
                data-coffee-id={shop.id}
                onClick={() => handleCardClick(shop.id)}
                className="cursor-pointer transition-transform hover:scale-102"
              >
                <CoffeeCard shop={shop} isSelected={selectedId === shop.id} theme="baltimore" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
