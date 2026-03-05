import { ApolloServer } from "@apollo/server";
import { ApolloServerPluginDrainHttpServer } from "@apollo/server/plugin/drainHttpServer";
import { expressMiddleware } from "@as-integrations/express5";
import { createServer } from "http";
import express from "express";
import { makeExecutableSchema } from "@graphql-tools/schema";
import { WebSocketServer } from "ws";
// import { useServer } from "graphql-ws/lib/use/ws";
import { useServer } from "graphql-ws/lib/use/ws";
import cors from "cors";
import resolvers from "./resolvers";
import typeDefs from "./typeDefs";
import sequelize from "./config/db";

const schema = makeExecutableSchema({ typeDefs, resolvers });

const app = express();
const httpServer = createServer(app);

const wsServer = new WebSocketServer({
  server: httpServer,
  path: "/subscriptions",
});

const serverCleanup = useServer({ schema }, wsServer);

const server = new ApolloServer({
  schema,
  plugins: [
    ApolloServerPluginDrainHttpServer({ httpServer }),
    {
      async serverWillStart() {
        return {
          async drainServer() {
            await serverCleanup.dispose();
          },
        };
      },
    },
  ],
});

await server.start();

app.use("/graphql", cors(), express.json(), expressMiddleware(server));

const PORT = process.env.PORT || 4000;

httpServer.listen(PORT, async () => {
  try {
    await sequelize.sync({ alter: true }); // Creates tables if not exist
    console.log("Database synced ✅");
  } catch (err) {
    console.error("DB sync error:", err);
  }
  console.log(`Server running at http://localhost:${PORT}/graphql`);
});
