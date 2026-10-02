export function getServerConfig() {
  return {
    nodeEnv: process.env.NODE_ENV ?? "development",
    port: process.env.PORT ?? "6060",
    sessionSecret:
      process.env.SESSION_SECRET ??
      "detofa-dev-session-secret-change-me-in-production",
    database: {
      dialect: (process.env.DB_DIALECT ?? "sqlite") as "postgres" | "sqlite",
      host: process.env.DB_HOST ?? "localhost",
      port: parseInt(process.env.DB_PORT ?? "5432", 10),
      username: process.env.DB_USERNAME ?? "postgres",
      password: process.env.DB_PASSWORD ?? "postgres",
      name: process.env.DB_NAME ?? "detofa",
      sync: process.env.DB_SYNC !== "false",
      logging: process.env.DB_LOGGING === "true",
      sqliteStorage: process.env.SQLITE_STORAGE ?? "data/detofa.sqlite",
    },
  };
}
