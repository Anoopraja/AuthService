import sequelize from "../db.js";

const run = async () => {
  const transaction = await sequelize.transaction();
  try {
    await sequelize.query(
      'ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "developerId" UUID',
      { transaction },
    );
    await sequelize.query(
      `UPDATE "users" AS users
       SET "developerId" = projects."developerId"
       FROM "projects" AS projects
       WHERE users."projectId" = projects.id
         AND users."developerId" IS NULL`,
      { transaction },
    );

    const [unownedUsers] = await sequelize.query(
      'SELECT 1 FROM "users" WHERE "developerId" IS NULL LIMIT 1',
      { transaction },
    );
    if (unownedUsers.length > 0) {
      throw new Error("Cannot assign developer ownership to every user");
    }

    await sequelize.query(
      'CREATE UNIQUE INDEX IF NOT EXISTS "projects_developerId_id_uidx" ON "projects" ("developerId", id)',
      { transaction },
    );
    await sequelize.query(
      'ALTER TABLE "users" ALTER COLUMN "developerId" SET NOT NULL',
      { transaction },
    );
    await sequelize.query(
      'CREATE INDEX IF NOT EXISTS "users_developerId_idx" ON "users" ("developerId")',
      { transaction },
    );
    await sequelize.query(
      `DO $$ BEGIN
        IF NOT EXISTS (
          SELECT 1 FROM pg_constraint
          WHERE conname = 'users_developerId_fkey'
            AND conrelid = '"users"'::regclass
        ) THEN
          ALTER TABLE "users"
          ADD CONSTRAINT "users_developerId_fkey"
          FOREIGN KEY ("developerId") REFERENCES "developers"(id)
          ON UPDATE CASCADE ON DELETE CASCADE;
        END IF;
        IF NOT EXISTS (
          SELECT 1 FROM pg_constraint
          WHERE conname = 'users_developerId_projectId_fkey'
            AND conrelid = '"users"'::regclass
        ) THEN
          ALTER TABLE "users"
          ADD CONSTRAINT "users_developerId_projectId_fkey"
          FOREIGN KEY ("developerId", "projectId")
          REFERENCES "projects"("developerId", id)
          ON UPDATE CASCADE ON DELETE CASCADE;
        END IF;
        IF NOT EXISTS (
          SELECT 1 FROM pg_constraint
          WHERE conname = 'users_projectId_roleId_fkey'
            AND conrelid = '"users"'::regclass
        ) THEN
          ALTER TABLE "users"
          ADD CONSTRAINT "users_projectId_roleId_fkey"
          FOREIGN KEY ("projectId", "roleId")
          REFERENCES "roles"("projectId", id)
          ON UPDATE CASCADE ON DELETE RESTRICT;
        END IF;
      END $$`,
      { transaction },
    );

    await transaction.commit();
    console.log("User developer ownership migration completed");
  } catch (error) {
    await transaction.rollback();
    throw error;
  } finally {
    await sequelize.close();
  }
};

run().catch((error) => {
  console.error("User developer ownership migration failed:", error.message);
  process.exitCode = 1;
});