import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres';

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    DO $$
    DECLARE
      prints_cat_id integer;
      leatherface_album_id integer;
    BEGIN
      SELECT id INTO prints_cat_id FROM "gallery_categories" WHERE "slug" = '3d-prints' LIMIT 1;
      SELECT id INTO leatherface_album_id FROM "gallery_albums" WHERE "slug" = 'leatherface' LIMIT 1;

      IF prints_cat_id IS NOT NULL AND leatherface_album_id IS NOT NULL THEN
        INSERT INTO "gallery_images" 
          ("title", "filename", "image_url", "thumb_url", "category_id", "album_id", "project", "orientation", "width", "height", "aspect_ratio", "order", "status")
        SELECT * FROM (VALUES
          ('Leatherface: Full Diorama Assembly & Chainsaw Pose', 'full_diorama_chainsaw_pose.webp', '/images/art/leatherface/full_diorama_chainsaw_pose.webp', '/images/art/leatherface/thumbnails/full_diorama_chainsaw_pose.webp', prints_cat_id, leatherface_album_id, 'Leatherface', 'portrait'::"enum_gallery_images_orientation", 1365, 2048, '2/3', 13, 'published'::"enum_gallery_images_status"),
          ('Leatherface: Wooden Fence, Corrugated Metal & Rocky Base Detail', 'wooden_fence_and_corrugated_metal_base.webp', '/images/art/leatherface/wooden_fence_and_corrugated_metal_base.webp', '/images/art/leatherface/thumbnails/wooden_fence_and_corrugated_metal_base.webp', prints_cat_id, leatherface_album_id, 'Leatherface', 'landscape'::"enum_gallery_images_orientation", 2048, 1365, '3/2', 14, 'published'::"enum_gallery_images_status"),
          ('Leatherface: Weathered Apron, Trousers & Lantern Base Detail', 'apron_trousers_and_lantern_base.webp', '/images/art/leatherface/apron_trousers_and_lantern_base.webp', '/images/art/leatherface/thumbnails/apron_trousers_and_lantern_base.webp', prints_cat_id, leatherface_album_id, 'Leatherface', 'portrait'::"enum_gallery_images_orientation", 1365, 2048, '2/3', 15, 'published'::"enum_gallery_images_status"),
          ('Leatherface: Screaming Mask & Raised Chainsaw Close-Up', 'upper_body_mask_and_chainsaw_closeup.webp', '/images/art/leatherface/upper_body_mask_and_chainsaw_closeup.webp', '/images/art/leatherface/thumbnails/upper_body_mask_and_chainsaw_closeup.webp', prints_cat_id, leatherface_album_id, 'Leatherface', 'landscape'::"enum_gallery_images_orientation", 2048, 1365, '3/2', 16, 'published'::"enum_gallery_images_status")
        ) AS v("title", "filename", "image_url", "thumb_url", "category_id", "album_id", "project", "orientation", "width", "height", "aspect_ratio", "order", "status")
        WHERE NOT EXISTS (
          SELECT 1 FROM "gallery_images" gi WHERE gi."filename" = v."filename" AND gi."album_id" = leatherface_album_id
        );
      END IF;
    END $$;
  `);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    DELETE FROM "gallery_images" 
    WHERE "filename" IN (
      'full_diorama_chainsaw_pose.webp',
      'wooden_fence_and_corrugated_metal_base.webp',
      'apron_trousers_and_lantern_base.webp',
      'upper_body_mask_and_chainsaw_closeup.webp'
    );
  `);
}
