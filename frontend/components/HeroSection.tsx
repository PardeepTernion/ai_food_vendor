"use client";

import SearchBar from "./SearchBar";
import { trendingItems } from "@/data/mockData";
import { TrendingUp } from "lucide-react";

interface HeroSectionProps {
  query: string;
  onSearch: (query: string) => void;
  isSearching: boolean;
}

export default function HeroSection({ query, onSearch, isSearching }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-amber-200/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-orange-200/30 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-100/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/70 backdrop-blur-sm rounded-full border border-amber-200/50 text-sm text-amber-700 font-medium mb-6">
            <span className="text-base">🇵🇰</span>
            AI-Powered Food Discovery for Karachi
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-4 leading-tight">
            Discover{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-orange-500 to-red-500">
              Karachi&apos;s Best
            </span>
            <br />
            Food Spots
          </h1>

          <p className="text-lg text-gray-600 max-w-xl mx-auto mb-8">
            From legendary biryani joints to hidden gem street food stalls — let AI guide you to your next favorite meal.
          </p>
        </div>

        <SearchBar query={query} onSearch={onSearch} isSearching={isSearching} />

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          <span className="flex items-center gap-1 text-xs text-gray-500 mr-1">
            <TrendingUp className="w-3 h-3" /> Trending:
          </span>
          {trendingItems.map((item) => (
            <button
              key={item.query}
              onClick={() => onSearch(item.query)}
              className="inline-flex items-center gap-1 px-3 py-1 bg-white/60 backdrop-blur-sm rounded-full text-xs text-gray-600 border border-gray-200/50 hover:border-amber-300 hover:text-amber-600 hover:bg-white transition-all duration-200"
            >
              <span>{item.emoji}</span>
              {item.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
