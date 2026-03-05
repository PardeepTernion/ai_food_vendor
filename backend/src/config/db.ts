import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || "15175"), // make sure DB_PORT is in .env
    dialect: "mysql",
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false, // allow Aiven self-signed cert
      },
    },
    logging: false,
  },
);

sequelize
  .authenticate()
  .then(() => console.log("Database connected ✅"))
  .catch((err) => console.error("DB connection error:", err));

export default sequelize;
