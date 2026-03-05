"use client";

import { categories } from "@/data/mockData";

interface CategoryChipsProps {
  activeCategory: string | null;
  onCategorySelect: (category: string | null) => void;
}

export default function CategoryChips({ activeCategory, onCategorySelect }: CategoryChipsProps) {
  return (
    <div className="w-full overflow-x-auto scrollbar-hide py-2">
      <div className="flex gap-2 min-w-max px-1">
        <button
          onClick={() => onCategorySelect(null)}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap border ${
            activeCategory === null
              ? "bg-amber-500 text-white border-amber-500 shadow-md shadow-amber-200"
              : "bg-white text-gray-600 border-gray-200 hover:border-amber-300 hover:text-amber-600 hover:shadow-sm"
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
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap border ${
              activeCategory === cat.query
                ? "bg-amber-500 text-white border-amber-500 shadow-md shadow-amber-200"
                : "bg-white text-gray-600 border-gray-200 hover:border-amber-300 hover:text-amber-600 hover:shadow-sm"
            }`}
          >
            <span className="text-base">{cat.emoji}</span>
            {cat.name}
          </button>
        ))}
      </div>
    </div>
  );
}
