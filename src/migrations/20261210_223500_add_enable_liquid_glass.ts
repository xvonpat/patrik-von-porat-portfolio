import { MigrateDownArgs, MigrateUpArgs, sql } from '@payloadcms/db-postgres';

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "public"."site_settings"
    ADD COLUMN IF NOT EXISTS "enable_liquid_glass" boolean DEFAULT false;
  `);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "public"."site_settings"
    DROP COLUMN IF EXISTS "enable_liquid_glass";
  `);
}
