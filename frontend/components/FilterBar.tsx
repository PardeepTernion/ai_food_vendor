"use client";

import { LayoutGrid, Map, SlidersHorizontal } from "lucide-react";
import { Area } from "@/types";

const areas: Area[] = [
  "DHA", "Clifton", "Saddar", "Gulshan", "Nazimabad",
  "North Nazimabad", "Burns Garden", "Bahadurabad",
  "Tariq Road", "PECHS", "Korangi", "FB Area",
];

interface FilterBarProps {
  selectedArea: string | null;
  onAreaChange: (area: string | null) => void;
  priceFilter: string | null;
  onPriceChange: (price: string | null) => void;
  viewMode: "grid" | "map";
  onViewModeChange: (mode: "grid" | "map") => void;
  resultCount: number;
}

export default function FilterBar({
  selectedArea,
  onAreaChange,
  priceFilter,
  onPriceChange,
  viewMode,
  onViewModeChange,
  resultCount,
}: FilterBarProps) {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-4">
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2 text-gray-500">
          <SlidersHorizontal className="w-4 h-4" />
          <span className="text-sm font-medium">Filters</span>
        </div>

        <select
          value={selectedArea || ""}
          onChange={(e) => onAreaChange(e.target.value || null)}
          className="px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 hover:border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-200 focus:border-amber-400 transition-all cursor-pointer"
        >
          <option value="">All Areas</option>
          {areas.map((area) => (
            <option key={area} value={area}>{area}</option>
          ))}
        </select>

        <select
          value={priceFilter || ""}
          onChange={(e) => onPriceChange(e.target.value || null)}
          className="px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 hover:border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-200 focus:border-amber-400 transition-all cursor-pointer"
        >
          <option value="">Any Price</option>
          <option value="budget">💚 Budget (Under ₨500)</option>
          <option value="mid">🟡 Mid-Range (₨500-1500)</option>
          <option value="premium">🔴 Premium (₨1500+)</option>
        </select>

        {(selectedArea || priceFilter) && (
          <button
            onClick={() => {
              onAreaChange(null);
              onPriceChange(null);
            }}
            className="text-xs text-amber-600 hover:text-amber-700 font-medium hover:underline transition-colors"
          >
            Clear filters
          </button>
        )}
      </div>

      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-400">
          {resultCount} {resultCount === 1 ? "spot" : "spots"} found
        </span>

        <div className="flex items-center bg-gray-100 rounded-lg p-0.5">
          <button
            onClick={() => onViewModeChange("grid")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
              viewMode === "grid"
                ? "bg-white text-amber-600 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
            Grid
          </button>
          <button
            onClick={() => onViewModeChange("map")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
              viewMode === "map"
                ? "bg-white text-amber-600 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <Map className="w-4 h-4" />
            Map
          </button>
        </div>
      </div>
    </div>
  );
}
