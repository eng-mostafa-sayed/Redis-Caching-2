import express, { NextFunction, Request, Response } from "express";
import logger from "./util/logger";
import { createClient } from "redis";
import helmet from "helmet";
import util from "util";

const PORT = process.env.PORT || 8000;
const REDIS_PORT = process.env.REDIS_PORT || 6379;
const REDIS_URL = process.env.REDIS_URL || `redis://localhost:${REDIS_PORT}`;

const redisClient = createClient({ url: REDIS_URL });

const app = express();
app.use(helmet());
app.use(express.json());

redisClient.on("error", (err) => {
  console.error("Redis Client Error", err);
});

redisClient.connect().then(() => {
  console.log("🛢️🛡️Connected to Redis 🛢️🛡️");
});

app.get("/", async (req: Request, res: Response, next: NextFunction) => {
  const { key, value } = req.body;
  console.log(`Setting key "${key}" with value "${value}"`);
  const response = await redisClient.set(key, value);
  res.json(response);
});

app.listen(PORT, () => {
  logger.info(`
      ################################################
      🛡️  Server listening is running on http://localhost:${PORT} 🛡️
      ################################################
    `);
});
