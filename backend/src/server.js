require("dotenv").config();

const { createApp } = require("./app");
const { assertDbConnection } = require("./config/db");
const { loadConfig } = require("./config/env");

async function start() {
  const config = loadConfig();

  await assertDbConnection();

  const app = createApp({ allowedOrigins: config.allowedOrigins });

  app.listen(config.port, () => {
    // eslint-disable-next-line no-console
    console.log(`Backend running on port ${config.port}`);
  });
}

start().catch((err) => {
  // eslint-disable-next-line no-console
  console.error("Failed to start server:", err);
  process.exit(1);
});

