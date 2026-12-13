import { MigrateUpArgs, sql } from '@payloadcms/db-postgres';

export async function up({ db }: MigrateUpArgs): Promise<void> {
  // Keep the enum compatible with older deployments. Payload limits new selections.
  await db.execute(sql`
    UPDATE "public"."site_settings"
    SET "homepage_background" = 'harmonic-nexus', "updated_at" = NOW()
    WHERE "homepage_background" IN (
      'alpine-landscape', 'ink-in-water', 'chladni-plate', 'ferrofluid-pickup'
    );
  `);
}

export async function down(): Promise<void> {
  // Harmonic Nexus is valid in both versions. Preserve any later editor choice.
}
