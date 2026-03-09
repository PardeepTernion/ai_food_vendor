"use client";

import { FoodSpot } from "@/types";
import { getPriceColor, getPriceLabel, getTypeLabel, getTypeColor } from "@/lib/utils";
import { Star, MapPin, TrendingUp, Gem, Moon } from "lucide-react";

interface FoodSpotCardProps {
  spot: FoodSpot;
}

const gradientMap: Record<string, string> = {
  "🍚": "from-amber-100 to-orange-50",
  "🔥": "from-red-100 to-orange-50",
  "🥩": "from-rose-100 to-red-50",
  "🦐": "from-cyan-100 to-blue-50",
  "🛒": "from-yellow-100 to-amber-50",
  "🍖": "from-orange-100 to-amber-50",
  "☕": "from-amber-100 to-yellow-50",
  "🍗": "from-orange-100 to-red-50",
  "🌙": "from-indigo-100 to-purple-50",
  "🍔": "from-yellow-100 to-orange-50",
  "🫓": "from-amber-100 to-yellow-50",
  "🚛": "from-gray-100 to-slate-50",
  "🌯": "from-green-100 to-lime-50",
  "🐟": "from-blue-100 to-cyan-50",
};

export default function FoodSpotCard({ spot }: FoodSpotCardProps) {
  const gradient = gradientMap[spot.image || "🍽️"] || "from-gray-100 to-gray-50";

  return (
    <div className="group relative bg-white rounded-3xl border-2 border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_-15px_rgba(245,158,11,0.2)] hover:border-amber-200 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden">
      <div className={`relative h-44 bg-gradient-to-br ${gradient} flex items-center justify-center overflow-hidden`}>
        <div className="absolute inset-0 bg-white/20 backdrop-blur-[2px]" />
        <span className="relative z-10 text-7xl group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 drop-shadow-xl">
          {spot.image || "🍽️"}
        </span>

        <div className="absolute top-3 left-3 flex gap-1.5 z-20">
          <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm backdrop-blur-md ${getTypeColor(spot.type).replace('bg-', 'bg-opacity-90 bg-')}`}>
            {getTypeLabel(spot.type)}
          </span>
        </div>

        <div className="absolute top-3 right-3 flex gap-1.5 z-20">
          {spot.trending && (
            <span className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-rose-500 to-red-500 shadow-md text-white">
              <TrendingUp className="w-3.5 h-3.5" /> Trending
            </span>
          )}
          {spot.hiddenGem && (
            <span className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-purple-500 to-indigo-500 shadow-md text-white">
              <Gem className="w-3.5 h-3.5" /> Hidden Gem
            </span>
          )}
          {spot.openLate && (
            <span className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-blue-500 to-cyan-500 shadow-md text-white">
              <Moon className="w-3.5 h-3.5" /> Late Night
            </span>
          )}
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-3">
          <h3 className="font-extrabold text-gray-900 text-xl leading-tight group-hover:text-amber-600 transition-colors">
            {spot.name}
          </h3>
          <div className="flex items-center gap-1 shrink-0 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200/50 shadow-sm">
            <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
            <span className="text-sm font-extrabold text-amber-900">{spot.rating}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-gray-500 text-sm mb-3 font-medium">
          <span className="flex items-center gap-1 bg-gray-50 px-2 py-0.5 rounded-md border border-gray-100">
            <MapPin className="w-3.5 h-3.5 text-gray-400" />
            {spot.area}
          </span>
          <span className="text-gray-300">•</span>
          <span className={`px-2.5 py-0.5 rounded-md text-xs font-bold border ${getPriceColor(spot.priceMax).replace('bg-', 'border-current bg-opacity-20 bg-')}`}>
            {getPriceLabel(spot.priceMax)}
          </span>
        </div>

        <p className="text-gray-600 text-sm line-clamp-2 mb-4 leading-relaxed font-medium">
          {spot.description}
        </p>

        <div className="flex items-center gap-2.5 mb-4 px-3.5 py-2.5 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border border-amber-100 shadow-[inset_0_1px_0_rgba(255,255,255,1)]">
          <span className="text-white text-[10px] font-bold uppercase tracking-widest bg-gradient-to-r from-amber-500 to-orange-500 px-2 py-1 rounded shadow-sm">Must Try</span>
          <span className="text-gray-800 text-sm font-bold truncate">{spot.popularDish}</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {spot.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-lg bg-gray-50 border border-gray-200 text-gray-600 text-[11px] font-bold tracking-wide"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5 pt-4 border-t-2 border-gray-50 flex items-center justify-between">
          <span className="text-gray-800 font-extrabold text-sm tracking-tight bg-gray-100 px-2.5 py-1 rounded-lg">{spot.priceRange}</span>
          <button className="text-sm font-extrabold text-amber-600 hover:text-amber-700 hover:bg-amber-50 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1">
            View Details <span className="opacity-70 group-hover:translate-x-1 group-hover:opacity-100 transition-all">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
