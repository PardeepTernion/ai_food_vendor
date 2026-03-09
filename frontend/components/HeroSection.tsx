"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import SearchBar from "./SearchBar";
import { trendingItems } from "@/data/mockData";
import { TrendingUp } from "lucide-react";

const HERO_IMAGES = [
  "/hero1.png",
  "/hero2.png",
  "/hero3.png",
  "/hero4.png",
];

interface HeroSectionProps {
  query: string;
  onSearch: (query: string) => void;
  isSearching: boolean;
}

export default function HeroSection({ query, onSearch, isSearching }: HeroSectionProps) {
  const [currentBg, setCurrentBg] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000); // Change image every 5 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden bg-black">
      {/* Background Images */}
      {HERO_IMAGES.map((src, index) => (
        <div
          key={src}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentBg ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={src}
            alt="Food background"
            fill
            priority={index === 0}
            quality={100}
            sizes="100vw"
            className="object-cover"
          />
        </div>
      ))}

      {/* Overlays to ensure text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 pointer-events-none" />

      {/* Subtle colorful glows, mostly hidden now but giving a vibe */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-50">
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-amber-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-orange-500/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-500/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-black/40 backdrop-blur-md rounded-full border border-white/20 text-sm text-white font-medium mb-6">
            <span className="text-base">🇵🇰</span>
            AI-Powered Food Discovery for Karachi
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight drop-shadow-lg">
            Discover{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-red-400">
              Karachi&apos;s Best
            </span>
            <br />
            Food Spots
          </h1>

          <p className="text-lg text-gray-200 max-w-xl mx-auto mb-8 drop-shadow">
            From legendary biryani joints to hidden gem street food stalls — let AI guide you to your next favorite meal.
          </p>
        </div>

        <SearchBar query={query} onSearch={onSearch} isSearching={isSearching} />

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          <span className="flex items-center gap-1 text-xs text-gray-300 mr-1 drop-shadow-sm">
            <TrendingUp className="w-3 h-3" /> Trending:
          </span>
          {trendingItems.map((item) => (
            <button
              key={item.query}
              onClick={() => onSearch(item.query)}
              className="inline-flex items-center gap-1 px-3 py-1 bg-black/50 backdrop-blur-md rounded-full text-xs text-gray-200 border border-white/20 hover:border-amber-400 hover:text-amber-400 hover:bg-black/70 transition-all duration-200 shadow-sm"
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
