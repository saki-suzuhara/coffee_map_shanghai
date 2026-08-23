import React from "react";
import { CoffeeShop } from "@/app/data/coffeeShops";

interface CoffeeCardProps {
  shop: CoffeeShop;
  isSelected: boolean;
  theme?: "shanghai" | "baltimore";
}

export default function CoffeeCard({ shop, isSelected, theme = "shanghai" }: CoffeeCardProps) {
  const isBaltimore = theme === "baltimore";

  const shellClasses = isBaltimore
    ? "bg-blue-50 border-blue-900 shadow-lg ring-2 ring-blue-400"
    : "bg-amber-50 border-amber-900 shadow-lg ring-2 ring-amber-400";

  const cardClasses = isBaltimore
    ? "bg-white border-blue-800 shadow-md hover:shadow-lg"
    : "bg-white border-amber-800 shadow-md hover:shadow-lg";

  const titleClasses = isBaltimore ? "text-blue-900" : "text-amber-900";
  const sectionLabelClasses = isBaltimore ? "text-blue-800" : "text-amber-800";
  const dividerClasses = isBaltimore ? "border-blue-200" : "border-amber-200";
  const accentClasses = isBaltimore ? "bg-blue-100 text-blue-900" : "bg-amber-100 text-amber-900";

  const sectionLabel = isBaltimore && shop.name === "Starbucks" ? "Recommended Coffee" : isBaltimore ? "Featured Bite" : "Recommended Coffee";
  const primaryLabel = isBaltimore ? "Style" : "Roast Level";
  const secondaryLabel = isBaltimore ? "Best For" : "Brew Method";
  const detailLabel = isBaltimore ? "Flavor Notes" : "Tasting Notes";

  return (
    <div
      className={`p-6 rounded-lg border-l-4 transition-all duration-300 ${
        isSelected ? shellClasses : cardClasses
      }`}
    >
      <div className="mb-4">
        <h3 className={`text-2xl font-bold mb-1 ${titleClasses}`}>{shop.name}</h3>
      </div>

      <div className={`border-t my-4 ${dividerClasses}`}></div>

      <div className="bg-white rounded px-4 py-3 mb-4">
        <p className="text-gray-700 leading-relaxed text-sm">{shop.cafeReview.personalThoughts}</p>
      </div>

      {shop.recommendedCoffee ? (
        <>
          <div className={`border-t my-4 ${dividerClasses}`}></div>

          <div className={`mb-6 rounded px-4 py-3 ${accentClasses}`}>
            <p className={`text-xs font-semibold uppercase tracking-wider mb-3 ${sectionLabelClasses}`}>
              {sectionLabel}
            </p>
            <p className={`text-lg font-semibold ${titleClasses}`}>{shop.recommendedCoffee.name}</p>
            <div className={`grid grid-cols-1 gap-2 mt-3 text-sm md:grid-cols-2 ${titleClasses}`}>
              <div>
                <p className="font-semibold">{primaryLabel}</p>
                <p>{shop.recommendedCoffee.roastLevel}</p>
              </div>
              <div>
                <p className="font-semibold">{secondaryLabel}</p>
                <p>{shop.recommendedCoffee.brewMethod}</p>
              </div>
            </div>
            <div className="mt-3 text-sm">
              <p className="font-semibold">{detailLabel}</p>
              <p>{shop.recommendedCoffee.tastingNotes}</p>
            </div>
            <p className="mt-3 text-gray-700 text-sm">{shop.recommendedCoffee.commentary}</p>
          </div>
        </>
      ) : null}
    </div>
  );
}
