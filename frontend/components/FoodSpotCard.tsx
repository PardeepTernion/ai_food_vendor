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
    <div className="group relative bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
      <div className={`relative h-40 bg-gradient-to-br ${gradient} flex items-center justify-center`}>
        <span className="text-6xl group-hover:scale-110 transition-transform duration-300">
          {spot.image || "🍽️"}
        </span>

        <div className="absolute top-3 left-3 flex gap-1.5">
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${getTypeColor(spot.type)}`}>
            {getTypeLabel(spot.type)}
          </span>
        </div>

        <div className="absolute top-3 right-3 flex gap-1.5">
          {spot.trending && (
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-rose-500 text-white">
              <TrendingUp className="w-3 h-3" /> Trending
            </span>
          )}
          {spot.hiddenGem && (
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-purple-500 text-white">
              <Gem className="w-3 h-3" /> Hidden Gem
            </span>
          )}
          {spot.openLate && (
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-indigo-500 text-white">
              <Moon className="w-3 h-3" /> Late Night
            </span>
          )}
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-bold text-gray-900 text-lg leading-tight group-hover:text-amber-600 transition-colors">
            {spot.name}
          </h3>
          <div className="flex items-center gap-1 shrink-0">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span className="text-sm font-bold text-gray-800">{spot.rating}</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-gray-500 text-sm mb-2">
          <MapPin className="w-3.5 h-3.5" />
          <span>{spot.area}</span>
          <span className="text-gray-300">•</span>
          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getPriceColor(spot.priceMax)}`}>
            {getPriceLabel(spot.priceMax)}
          </span>
        </div>

        <p className="text-gray-500 text-sm line-clamp-2 mb-3 leading-relaxed">
          {spot.description}
        </p>

        <div className="flex items-center gap-2 mb-3 px-3 py-2 bg-amber-50 rounded-lg border border-amber-100">
          <span className="text-amber-500 text-xs font-semibold uppercase tracking-wider">Must Try</span>
          <span className="text-gray-800 text-sm font-medium">{spot.popularDish}</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {spot.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-full bg-gray-50 border border-gray-100 text-gray-500 text-xs"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-3 pt-3 border-t border-gray-50 flex items-center justify-between">
          <span className="text-gray-600 font-semibold text-sm">{spot.priceRange}</span>
          <button className="text-xs font-medium text-amber-600 hover:text-amber-700 hover:underline transition-colors">
            View Details →
          </button>
        </div>
      </div>
    </div>
  );
}
