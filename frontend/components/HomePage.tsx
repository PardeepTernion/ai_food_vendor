"use client";

import { useState, useMemo, useCallback } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import HeroSection from "./HeroSection";
import CategoryChips from "./CategoryChips";
import FilterBar from "./FilterBar";
import FoodSpotCard from "./FoodSpotCard";
import { mockFoodSpots } from "@/data/mockData";
import { filterFoodSpots } from "@/lib/utils";
import { Utensils } from "lucide-react";

const MapView = dynamic(() => import("./MapView"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[500px] md:h-[600px] rounded-2xl bg-gray-100 animate-pulse flex items-center justify-center">
      <span className="text-gray-400 text-sm">Loading map...</span>
    </div>
  ),
});

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedArea, setSelectedArea] = useState<string | null>(null);
  const [priceFilter, setPriceFilter] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "map">("grid");
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = useCallback((newQuery: string) => {
    setQuery(newQuery);
    if (newQuery.trim()) {
      setIsSearching(true);
      setTimeout(() => setIsSearching(false), 600);
    } else {
      setIsSearching(false);
    }
  }, []);

  const filteredSpots = useMemo(
    () => filterFoodSpots(mockFoodSpots, query, activeCategory, selectedArea, priceFilter),
    [query, activeCategory, selectedArea, priceFilter],
  );

  const handleCategorySelect = useCallback((category: string | null) => {
    setActiveCategory(category);
    setQuery("");
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <HeroSection query={query} onSearch={handleSearch} isSearching={isSearching} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <CategoryChips activeCategory={activeCategory} onCategorySelect={handleCategorySelect} />

        <FilterBar
          selectedArea={selectedArea}
          onAreaChange={setSelectedArea}
          priceFilter={priceFilter}
          onPriceChange={setPriceFilter}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          resultCount={filteredSpots.length}
        />

        {viewMode === "grid" ? (
          filteredSpots.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
              {filteredSpots.map((spot) => (
                <FoodSpotCard key={spot.id} spot={spot} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mb-4 shadow-inner shadow-amber-200">
                <Utensils className="w-8 h-8 text-amber-500" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">No spots found</h3>
              <p className="text-gray-500 text-sm max-w-md">
                Try adjusting your search or filters to discover more food spots in Karachi.
              </p>
            </div>
          )
        ) : (
          <div className="mt-4">
            <MapView spots={filteredSpots} />
          </div>
        )}
      </div>

      <footer className="bg-gradient-to-b from-white to-orange-50/50 border-t border-amber-100 py-12 mt-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 opacity-20" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="relative w-10 h-10 rounded-full overflow-hidden shadow-lg shadow-amber-500/20">
              <Image 
                src="/logo.png" 
                alt="khiEats Logo" 
                fill 
                className="object-cover"
              />
            </div>
            <span className="font-extrabold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-600 tracking-tight">
              khiEats
            </span>
          </div>
          <p className="text-sm text-gray-600 mb-6 max-w-sm mx-auto font-medium">
            AI-powered food discovery for Karachi, Pakistan.
            Finding your next favorite meal has never been easier.
          </p>
          <div className="w-24 h-px bg-amber-200 mx-auto mb-6" />
          <p className="text-xs text-amber-900/60 font-bold tracking-wide uppercase">
            © {new Date().getFullYear()} KhiEats. Made with ❤️ in Karachi.
          </p>
        </div>
      </footer>
    </div>
  );
}
