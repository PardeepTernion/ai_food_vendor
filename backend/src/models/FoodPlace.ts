import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const FoodPlace = sequelize.define("FoodPlace", {
  name: { type: DataTypes.STRING, allowNull: false },
  type: { type: DataTypes.STRING, allowNull: false }, // restaurant, street_vendor, hidden_gem
  area: { type: DataTypes.STRING, allowNull: false },
  latitude: { type: DataTypes.FLOAT },
  longitude: { type: DataTypes.FLOAT },
  priceRange: { type: DataTypes.STRING },
  rating: { type: DataTypes.FLOAT },
  popularDish: { type: DataTypes.STRING },
  tags: { type: DataTypes.JSON }, // e.g., ["Street Food", "Trending"]
});

export default FoodPlace;
