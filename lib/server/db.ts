import "reflect-metadata";
import { mkdirSync } from "fs";
import { dirname, resolve } from "path";
import { Sequelize } from "sequelize-typescript";
import { getServerConfig } from "./config";
import { models } from "./database/models";
import { seedBibleVersions } from "./seed";

type GlobalDb = {
  sequelize?: Sequelize;
  ready?: Promise<Sequelize>;
  seeded?: boolean;
};

const globalForDb = globalThis as typeof globalThis & { __detofaDb?: GlobalDb };

function createSequelize(): Sequelize {
  const config = getServerConfig().database;
  const logging = config.logging ? console.log : false;

  if (config.dialect === "sqlite") {
    const storage = resolve(
      /*turbopackIgnore: true*/ process.cwd(),
      config.sqliteStorage,
    );
    mkdirSync(dirname(storage), { recursive: true });
    return new Sequelize({
      dialect: "sqlite",
      storage,
      logging,
      models,
    });
  }

  return new Sequelize({
    dialect: "postgres",
    host: config.host,
    port: config.port,
    username: config.username,
    password: config.password,
    database: config.name,
    logging,
    models,
  });
}

/**
 * Next/Turbopack can evaluate `lib/server/database/models` more than once.
 * Always re-bind the models from the current module graph onto the shared
 * Sequelize instance so route handlers and services share the same classes.
 */
export async function ensureDb(): Promise<Sequelize> {
  if (!globalForDb.__detofaDb) {
    globalForDb.__detofaDb = {};
  }
  const state = globalForDb.__detofaDb;

  if (!state.ready) {
    state.ready = (async () => {
      const sequelize = createSequelize();
      const config = getServerConfig();
      await sequelize.authenticate();
      if (config.database.sync) {
        // Columns/patches before sync so indexes on new fields can be created.
        await ensureSchemaPatches(sequelize, config.database.dialect);
        // SQLite alter recreates tables via DROP/backup copies. That breaks on
        // child FKs (verses → bible_versions) and leftover *_backup tables.
        // Create missing tables only; delete data/detofa.sqlite after model changes.
        const useAlter =
          config.nodeEnv !== "production" &&
          config.database.dialect !== "sqlite";
        await sequelize.sync({ alter: useAlter });
        await ensureSchemaPatches(sequelize, config.database.dialect);
      }
      state.sequelize = sequelize;
      return sequelize;
    })().catch((error) => {
      // Allow the next request to retry instead of sticking on a rejected promise.
      state.ready = undefined;
      state.sequelize = undefined;
      throw error;
    });
  }

  try {
    const sequelize = await state.ready;
    sequelize.addModels(models);

    if (getServerConfig().database.sync) {
      await ensureSchemaPatches(sequelize, getServerConfig().database.dialect);
    }

    if (!state.seeded && getServerConfig().nodeEnv !== "production") {
      await seedBibleVersions();
      state.seeded = true;
    }

    return sequelize;
  } catch (error) {
    state.ready = undefined;
    state.sequelize = undefined;
    throw error;
  }
}

/** Add tables/columns SQLite sync may miss on an already-warm process. */
async function ensureSchemaPatches(
  sequelize: Sequelize,
  dialect: "sqlite" | "postgres",
): Promise<void> {
  // Columns first — model.sync() may create indexes that require them.
  const patches =
    dialect === "sqlite"
      ? [
          `ALTER TABLE trivia_questions ADD COLUMN status VARCHAR(16) NOT NULL DEFAULT 'active'`,
          `ALTER TABLE verse_questions ADD COLUMN status VARCHAR(16) NOT NULL DEFAULT 'active'`,
          `ALTER TABLE verse_questions ADD COLUMN ageBand VARCHAR(16) NOT NULL DEFAULT 'over10'`,
          `ALTER TABLE trivia_questions ADD COLUMN ageBand VARCHAR(16) NOT NULL DEFAULT 'over10'`,
          `UPDATE verse_questions SET ageBand = 'under10' WHERE ageBand = 'under15'`,
          `UPDATE verse_questions SET ageBand = 'over10' WHERE ageBand = 'over15'`,
          `UPDATE trivia_questions SET ageBand = 'under10' WHERE ageBand = 'under15'`,
          `UPDATE trivia_questions SET ageBand = 'over10' WHERE ageBand = 'over15'`,
        ]
      : [
          `ALTER TABLE trivia_questions ADD COLUMN IF NOT EXISTS status VARCHAR(16) NOT NULL DEFAULT 'active'`,
          `ALTER TABLE verse_questions ADD COLUMN IF NOT EXISTS status VARCHAR(16) NOT NULL DEFAULT 'active'`,
          `ALTER TABLE verse_questions ADD COLUMN IF NOT EXISTS "ageBand" VARCHAR(16) NOT NULL DEFAULT 'over10'`,
          `ALTER TABLE trivia_questions ADD COLUMN IF NOT EXISTS "ageBand" VARCHAR(16) NOT NULL DEFAULT 'over10'`,
          `UPDATE verse_questions SET "ageBand" = 'under10' WHERE "ageBand" = 'under15'`,
          `UPDATE verse_questions SET "ageBand" = 'over10' WHERE "ageBand" = 'over15'`,
          `UPDATE trivia_questions SET "ageBand" = 'under10' WHERE "ageBand" = 'under15'`,
          `UPDATE trivia_questions SET "ageBand" = 'over10' WHERE "ageBand" = 'over15'`,
        ];

  for (const sql of patches) {
    try {
      await sequelize.query(sql);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      // Column already exists — expected on subsequent boots.
      if (
        !/duplicate column|already exists|SQLITE_ERROR: duplicate/i.test(
          message,
        )
      ) {
        console.warn(`[db] schema patch skipped: ${message}`);
      }
    }
  }

  // New model tables (e.g. users) after the first sync in a long-lived process.
  for (const model of sequelize.modelManager.models) {
    await model.sync();
  }
}
