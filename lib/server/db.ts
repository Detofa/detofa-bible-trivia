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
          `ALTER TABLE users ADD COLUMN permissions JSON NOT NULL DEFAULT '[]'`,
          `ALTER TABLE users ADD COLUMN sessionVersion INTEGER NOT NULL DEFAULT 0`,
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
          `ALTER TABLE users ADD COLUMN IF NOT EXISTS "permissions" JSON NOT NULL DEFAULT '[]'`,
          `ALTER TABLE users ADD COLUMN IF NOT EXISTS "sessionVersion" INTEGER NOT NULL DEFAULT 0`,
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

  await migratePageVisitsTable(sequelize, dialect);

  // Sequelize-typescript can self-reference FKs when models reload under Next.
  // Always force the real parent tables after sync.
  await ensureForeignKeys(sequelize, dialect);
}

async function migratePageVisitsTable(
  sequelize: Sequelize,
  dialect: "sqlite" | "postgres",
): Promise<void> {
  const [rows] =
    dialect === "sqlite"
      ? await sequelize.query(`PRAGMA table_info("page_visits")`)
      : await sequelize.query(
          `SELECT column_name AS name
           FROM information_schema.columns
           WHERE table_schema = current_schema()
             AND table_name = 'page_visits'`,
        );
  const columns = rows as Array<{ name: string }>;
  if (columns.length === 0) {
    return;
  }

  const names = new Set(columns.map((column) => column.name));
  if (names.has("visitDate") && names.has("count")) {
    return;
  }
  if (!names.has("visitedAt")) {
    throw new Error(
      "Cannot migrate page_visits: expected visitDate/count or legacy visitedAt columns.",
    );
  }

  await sequelize.transaction(async (transaction) => {
    await sequelize.query(
      `CREATE TABLE "page_visits_migrated" (
        "visitDate" DATE NOT NULL PRIMARY KEY,
        "count" INTEGER NOT NULL DEFAULT 0
      )`,
      { transaction },
    );
    if (dialect === "sqlite") {
      await sequelize.query(
        `INSERT INTO "page_visits_migrated" ("visitDate", "count")
         SELECT date("visitedAt", '+2 hours'), COUNT(*)
         FROM "page_visits"
         WHERE "visitedAt" IS NOT NULL
           AND date("visitedAt", '+2 hours') IS NOT NULL
         GROUP BY date("visitedAt", '+2 hours')`,
        { transaction },
      );
    } else {
      await sequelize.query(
        `INSERT INTO "page_visits_migrated" ("visitDate", "count")
         SELECT (("visitedAt" AT TIME ZONE 'UTC') + INTERVAL '2 hours')::date,
                COUNT(*)::integer
         FROM "page_visits"
         WHERE "visitedAt" IS NOT NULL
         GROUP BY (("visitedAt" AT TIME ZONE 'UTC') + INTERVAL '2 hours')::date`,
        { transaction },
      );
    }
    await sequelize.query(`DROP TABLE "page_visits"`, { transaction });
    await sequelize.query(
      `ALTER TABLE "page_visits_migrated" RENAME TO "page_visits"`,
      { transaction },
    );
  });
}

/**
 * Repair FKs that wrongly point at the child table (e.g. verseId → verse_questions).
 */
async function ensureForeignKeys(
  sequelize: Sequelize,
  dialect: "sqlite" | "postgres",
): Promise<void> {
  if (dialect !== "postgres") {
    return;
  }

  const repairs: Array<{
    table: string;
    name: string;
    expectedRef: string;
  }> = [
    {
      table: "verse_questions",
      name: "verse_questions_verseId_fkey",
      expectedRef: "verses",
    },
    {
      table: "verse_bookmarks",
      name: "verse_bookmarks_verseId_fkey",
      expectedRef: "verses",
    },
    {
      table: "verses",
      name: "verses_versionId_fkey",
      expectedRef: "bible_versions",
    },
  ];

  for (const repair of repairs) {
    try {
      const [rows] = await sequelize.query(
        `SELECT c.conname AS name, pg_get_constraintdef(c.oid) AS def
         FROM pg_constraint c
         JOIN pg_class t ON t.oid = c.conrelid
         WHERE t.relname = :table
           AND c.contype = 'f'
           AND (c.conname = :name OR lower(c.conname) = lower(:name))`,
        {
          replacements: { table: repair.table, name: repair.name },
        },
      );

      const constraints = Array.isArray(rows)
        ? (rows as Array<{ name?: string; def?: string }>)
        : [];
      const correct = constraints.find(
        (row) =>
          row.def &&
          (row.def.includes(`REFERENCES ${repair.expectedRef}(`) ||
            row.def.includes(`REFERENCES "${repair.expectedRef}"(`)),
      );
      if (correct && constraints.length === 1) {
        continue;
      }

      for (const row of constraints) {
        if (!row.name) continue;
        await sequelize.query(
          `ALTER TABLE "${repair.table}" DROP CONSTRAINT IF EXISTS "${row.name}"`,
        );
      }

      const fkColumn =
        repair.name === "verses_versionId_fkey" ? "versionId" : "verseId";
      const onDelete =
        repair.expectedRef === "bible_versions" ? "NO ACTION" : "CASCADE";
      await sequelize.query(
        `ALTER TABLE "${repair.table}"
         ADD CONSTRAINT "${repair.name}"
         FOREIGN KEY ("${fkColumn}") REFERENCES "${repair.expectedRef}"(id)
         ON UPDATE CASCADE ON DELETE ${onDelete}`,
      );
      console.warn(
        `[db] repaired FK ${repair.name} → ${repair.expectedRef}(id)`,
      );
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.warn(`[db] FK repair skipped (${repair.name}): ${message}`);
    }
  }
}
