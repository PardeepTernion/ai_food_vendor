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
          <SlidersHorizontal className="w-4 h-4 text-amber-500" />
          <span className="text-sm font-bold text-gray-700">Filters</span>
        </div>

        <select
          value={selectedArea || ""}
          onChange={(e) => onAreaChange(e.target.value || null)}
          className="px-3 py-2 text-sm font-medium border-2 border-amber-100 rounded-xl bg-white text-gray-700 hover:border-amber-300 focus:outline-none focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 transition-all cursor-pointer shadow-sm"
        >
          <option value="">All Areas</option>
          {areas.map((area) => (
            <option key={area} value={area}>{area}</option>
          ))}
        </select>

        <select
          value={priceFilter || ""}
          onChange={(e) => onPriceChange(e.target.value || null)}
          className="px-3 py-2 text-sm font-medium border-2 border-amber-100 rounded-xl bg-white text-gray-700 hover:border-amber-300 focus:outline-none focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 transition-all cursor-pointer shadow-sm"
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
            className="text-xs text-amber-600 hover:text-amber-500 font-bold hover:underline transition-colors px-2 py-1 rounded-md hover:bg-amber-50"
          >
            Clear filters
          </button>
        )}
      </div>

      <div className="flex items-center gap-4 mt-4 sm:mt-0">
        <span className="text-sm font-semibold text-gray-500">
          <span className="text-amber-600 font-bold">{resultCount}</span> {resultCount === 1 ? "spot" : "spots"} found
        </span>

        <div className="flex items-center bg-gray-100 border border-gray-200 rounded-xl p-1 shadow-inner">
          <button
            onClick={() => onViewModeChange("grid")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-bold transition-all duration-200 ${
              viewMode === "grid"
                ? "bg-white text-amber-600 shadow-md transform scale-105"
                : "text-gray-500 hover:text-gray-700 hover:bg-gray-200"
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
            Grid
          </button>
          <button
            onClick={() => onViewModeChange("map")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-bold transition-all duration-200 ${
              viewMode === "map"
                ? "bg-white text-amber-600 shadow-md transform scale-105"
                : "text-gray-500 hover:text-gray-700 hover:bg-gray-200"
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
