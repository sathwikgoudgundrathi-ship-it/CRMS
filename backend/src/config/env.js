function getEnv(key, { required = false, defaultValue } = {}) {
  const value = process.env[key];
  if (value === undefined || value === "") {
    if (required) {
      const err = new Error(`${key} is required`);
      err.statusCode = 500;
      throw err;
    }
    return defaultValue;
  }
  return value;
}

function parseCsv(value) {
  return value
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function loadConfig() {
  const frontendUrlsRaw =
    getEnv("FRONTEND_URLS", { defaultValue: "" }) ||
    getEnv("FRONTEND_URL", { defaultValue: "" });

  const allowedOrigins = frontendUrlsRaw
    ? parseCsv(frontendUrlsRaw)
    : ["http://localhost:3000", "http://localhost:8080"];

  return {
    nodeEnv: getEnv("NODE_ENV", { defaultValue: "development" }),
    port: Number(getEnv("PORT", { defaultValue: "5000" })),
    allowedOrigins,

    db: {
      host: getEnv("DB_HOST", { required: true }),
      port: Number(getEnv("DB_PORT", { defaultValue: "3306" })),
      user: getEnv("DB_USER", { required: true }),
      password: getEnv("DB_PASSWORD", { defaultValue: "" }),
      name: getEnv("DB_NAME", { required: true }),
      connectionLimit: Number(getEnv("DB_CONNECTION_LIMIT", { defaultValue: "10" })),
    },

    jwt: {
      secret: getEnv("JWT_SECRET", { required: true }),
      expiresIn: getEnv("JWT_EXPIRES_IN", { defaultValue: "7d" }),
    },
  };
}

module.exports = { loadConfig };

