"use client";

import { categories } from "@/data/mockData";

interface CategoryChipsProps {
  activeCategory: string | null;
  onCategorySelect: (category: string | null) => void;
}

export default function CategoryChips({ activeCategory, onCategorySelect }: CategoryChipsProps) {
  return (
    <div className="w-full overflow-x-auto scrollbar-hide py-3">
      <div className="flex gap-2 min-w-max px-1">
        <button
          onClick={() => onCategorySelect(null)}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 whitespace-nowrap border ${
            activeCategory === null
              ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white border-transparent shadow-[0_4px_15px_-3px_rgba(245,158,11,0.5)] transform -translate-y-0.5"
              : "bg-white text-gray-700 border-amber-200 hover:border-amber-400 hover:text-amber-600 hover:bg-amber-50 hover:shadow-md"
          }`}
        >
          🍽️ All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.name}
            onClick={() =>
              onCategorySelect(activeCategory === cat.query ? null : cat.query)
            }
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 whitespace-nowrap border ${
              activeCategory === cat.query
                ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white border-transparent shadow-[0_4px_15px_-3px_rgba(245,158,11,0.5)] transform -translate-y-0.5"
                : "bg-white text-gray-700 border-amber-200 hover:border-amber-400 hover:text-amber-600 hover:bg-amber-50 hover:shadow-md"
            }`}
          >
            <span className="text-lg drop-shadow-sm">{cat.emoji}</span>
            {cat.name}
          </button>
        ))}
      </div>
    </div>
  );
}
