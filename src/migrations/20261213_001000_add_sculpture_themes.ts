import { MigrateUpArgs, sql } from '@payloadcms/db-postgres';

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TYPE "public"."enum_site_settings_homepage_background" ADD VALUE IF NOT EXISTS 'the-unfinished';
    ALTER TYPE "public"."enum_site_settings_homepage_background" ADD VALUE IF NOT EXISTS 'obsidian-monolith';
  `);
}

export async function down(): Promise<void> {
  // Retain enum values to avoid recreating the type or losing a saved selection.
}
