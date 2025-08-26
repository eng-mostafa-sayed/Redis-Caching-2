import winston, { createLogger, format, transports } from "winston";

const logFormat = winston.format.printf(
  ({ timestamp, level, message }) => `${timestamp} ${level}: ${message}`
);

const logger = createLogger({
  level: "info",
  format: format.combine(
    format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    format.colorize(),
    logFormat
  ),
  transports: [new transports.Console()],
});

export default logger;
