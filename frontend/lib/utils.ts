import { FoodSpot } from "@/types";

export function getPriceColor(priceMax: number): string {
  if (priceMax <= 500) return "text-emerald-600 bg-emerald-50";
  if (priceMax <= 1500) return "text-amber-600 bg-amber-50";
  return "text-red-600 bg-red-50";
}

export function getPriceLabel(priceMax: number): string {
  if (priceMax <= 500) return "Budget";
  if (priceMax <= 1500) return "Mid-Range";
  return "Premium";
}

export function getTypeLabel(type: string): string {
  switch (type) {
    case "restaurant":
      return "Restaurant";
    case "street_vendor":
      return "Street Food";
    case "hidden_gem":
      return "Hidden Gem";
    case "trending":
      return "Trending";
    default:
      return type;
  }
}

export function getTypeColor(type: string): string {
  switch (type) {
    case "restaurant":
      return "bg-blue-100 text-blue-700";
    case "street_vendor":
      return "bg-orange-100 text-orange-700";
    case "hidden_gem":
      return "bg-purple-100 text-purple-700";
    case "trending":
      return "bg-rose-100 text-rose-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
}

export function filterFoodSpots(
  spots: FoodSpot[],
  query: string,
  activeCategory: string | null,
  selectedArea: string | null,
  priceFilter: string | null,
): FoodSpot[] {
  let filtered = [...spots];

  if (query.trim()) {
    const q = query.toLowerCase();
    filtered = filtered.filter(
      (spot) =>
        spot.name.toLowerCase().includes(q) ||
        spot.description.toLowerCase().includes(q) ||
        spot.area.toLowerCase().includes(q) ||
        spot.popularDish.toLowerCase().includes(q) ||
        spot.tags.some((tag) => tag.toLowerCase().includes(q)) ||
        spot.type.toLowerCase().includes(q),
    );
  }

  if (activeCategory) {
    const cat = activeCategory.toLowerCase();
    filtered = filtered.filter(
      (spot) =>
        spot.tags.some((tag) => tag.toLowerCase().includes(cat)) ||
        spot.name.toLowerCase().includes(cat) ||
        spot.popularDish.toLowerCase().includes(cat) ||
        spot.description.toLowerCase().includes(cat),
    );
  }

  if (selectedArea) {
    filtered = filtered.filter((spot) => spot.area === selectedArea);
  }

  if (priceFilter) {
    switch (priceFilter) {
      case "budget":
        filtered = filtered.filter((spot) => spot.priceMax <= 500);
        break;
      case "mid":
        filtered = filtered.filter(
          (spot) => spot.priceMax > 500 && spot.priceMax <= 1500,
        );
        break;
      case "premium":
        filtered = filtered.filter((spot) => spot.priceMax > 1500);
        break;
    }
  }

  return filtered;
}
