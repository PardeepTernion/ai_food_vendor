export interface FoodSpot {
  id: string;
  name: string;
  type: FoodSpotType;
  area: Area;
  latitude: number;
  longitude: number;
  priceRange: string;
  priceMin: number;
  priceMax: number;
  rating: number;
  description: string;
  popularDish: string;
  tags: Tag[];
  image?: string;
  openLate?: boolean;
  trending?: boolean;
  hiddenGem?: boolean;
}

export type FoodSpotType = "restaurant" | "street_vendor" | "hidden_gem" | "trending";

export type Area =
  | "DHA"
  | "Clifton"
  | "Saddar"
  | "Gulshan"
  | "Nazimabad"
  | "North Nazimabad"
  | "Burns Garden"
  | "Bahadurabad"
  | "Tariq Road"
  | "PECHS"
  | "Korangi"
  | "FB Area";

export type Tag =
  | "Street Food"
  | "Hidden Gem"
  | "Trending"
  | "Restaurant"
  | "Late Night"
  | "Budget Friendly"
  | "Premium"
  | "Desi"
  | "Fast Food"
  | "Cafe"
  | "BBQ"
  | "Biryani"
  | "Burgers"
  | "Shawarma"
  | "Chinese"
  | "Seafood";

export type Category = {
  name: string;
  emoji: string;
  query: string;
};

export type TrendingItem = {
  name: string;
  emoji: string;
  query: string;
};
