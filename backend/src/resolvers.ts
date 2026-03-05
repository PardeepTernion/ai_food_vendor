import FoodPlace from "./models/FoodPlace.js";

const resolvers = {
  Query: {
    foodPlaces: async (_, { filter }) => {
      const where = {};
      if (filter?.type) where.type = filter.type;
      if (filter?.area) where.area = filter.area;
      if (filter?.priceMax) where.priceRange = { lte: filter.priceMax };
      return await FoodPlace.findAll({ where });
    },
    foodPlace: async (_, { id }) => {
      return await FoodPlace.findByPk(id);
    },
  },
  Mutation: {
    addFoodPlace: async (_, { input }) => {
      const foodPlace = await FoodPlace.create(input);
      return foodPlace;
    },
  },
};

export default resolvers;
