# Redis Caching 2

This project is a Node.js application using Express and Redis, with enhanced logging via Winston.

## Features

- Express server setup
- Redis caching integration
- Custom logger with timestamped output using Winston

## Setup

1. Install dependencies:

   ```powershell
   npm install
   ```

2. Start the server:

   ```powershell
   npm start
   ```

## Logger Usage

The logger is set up in `src/util/logger.ts` using Winston. It prints logs with timestamps before each message.

Example:

```typescript
import logger from "./src/util/logger";
logger.info("Server started");
```

## Requirements

- Node.js v16 or higher
- Redis server
