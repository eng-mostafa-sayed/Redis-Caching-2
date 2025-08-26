import express from "express";
import logger from "./util/logger";

const app = express();
const PORT = process.env.PORT || 3000;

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
