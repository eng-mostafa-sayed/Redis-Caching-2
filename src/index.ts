import express from "express";
import logger from "./util/logger";
import { createClient } from "redis";
const helmet = require("helmet");

const PORT = process.env.PORT || 8000;
const REDIS_PORT = process.env.REDIS_PORT || 6379;
const REDIS_URL = process.env.REDIS_URL || `redis://localhost:${REDIS_PORT}`;

const app = express();
app.use(helmet());
app.use(express.json());

const redisClient = createClient({ url: REDIS_URL });

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(PORT, () => {
  logger.info(`
      ################################################
      🛡️  Server listening is running on http://localhost:${PORT} 🛡️
      ################################################
    `);
});
