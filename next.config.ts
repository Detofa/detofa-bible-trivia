import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep our hand-written AGENTS.md (do not let Next overwrite it).
  agentRules: false,
  serverExternalPackages: [
    "sequelize",
    "sequelize-typescript",
    "sqlite3",
    "pg",
    "pg-hstore",
  ],
};

export default nextConfig;
