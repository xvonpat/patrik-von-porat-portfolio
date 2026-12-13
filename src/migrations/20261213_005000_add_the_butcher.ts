import { MigrateUpArgs, sql } from '@payloadcms/db-postgres';

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TYPE "public"."enum_site_settings_homepage_background"
    ADD VALUE IF NOT EXISTS 'the-butcher';
  `);
}

export async function down(): Promise<void> {
  // Keep the label so a rollback never discards an editor's saved theme.
}
