import { gql } from "graphql-tag";

const typeDefs = gql`
  type FoodPlace {
    id: ID!
    name: String!
    type: String!
    area: String!
    latitude: Float
    longitude: Float
    priceRange: String
    rating: Float
    popularDish: String
    tags: [String!]
  }

  input FoodFilterInput {
    type: String
    area: String
    priceMax: Float
    tags: [String!]
  }

  input AddFoodPlaceInput {
    name: String!
    type: String!
    area: String!
    latitude: Float
    longitude: Float
    priceRange: String
    popularDish: String
    tags: [String!]
  }

  type Query {
    foodPlaces(filter: FoodFilterInput): [FoodPlace!]!
    foodPlace(id: ID!): FoodPlace!
  }

  type Mutation {
    addFoodPlace(input: AddFoodPlaceInput!): FoodPlace!
  }
`;

export default typeDefs;
