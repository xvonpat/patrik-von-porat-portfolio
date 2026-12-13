import * as migration_20260527_202303 from './20260527_202303';
import * as migration_20260527_203823 from './20260527_203823';
import * as migration_20260527_204729 from './20260527_204729';
import * as migration_20260527_205225 from './20260527_205225';
import * as migration_20260527_205507 from './20260527_205507';
import * as migration_20260527_205655 from './20260527_205655';
import * as migration_20260601_210827_add_seo_fields_to_posts from './20260601_210827_add_seo_fields_to_posts';
import * as migration_20260601_212030_add_admin_links_collection from './20260601_212030_add_admin_links_collection';
import * as migration_20260616_204349_enable_rls_on_all_tables from './20260616_204349_enable_rls_on_all_tables';
import * as migration_20261006_220000_add_categories_collection from './20261006_220000_add_categories_collection';
import * as migration_20261010_193000_add_gallery_collections from './20261010_193000_add_gallery_collections';
import * as migration_20261010_220000_add_eddie_the_trooper_images from './20261010_220000_add_eddie_the_trooper_images';
import * as migration_20261010_223000_add_more_eddie_images from './20261010_223000_add_more_eddie_images';
import * as migration_20261011_003000_add_gallery_albums from './20261011_003000_add_gallery_albums';
import * as migration_20261011_131500_add_priming_eddie_images from './20261011_131500_add_priming_eddie_images';
import * as migration_20261013_221500_enable_rls_gallery_albums from './20261013_221500_enable_rls_gallery_albums';
import * as migration_20261014_200500_add_base_prep_eddie_images from './20261014_200500_add_base_prep_eddie_images';
import * as migration_20261015_191000_add_dry_fit_eddie_images from './20261015_191000_add_dry_fit_eddie_images';
import * as migration_20261016_181500_add_grey_primer_eddie_images from './20261016_181500_add_grey_primer_eddie_images';
import * as migration_20261017_000000_add_site_settings_global from './20261017_000000_add_site_settings_global';
import * as migration_20261017_010000_add_digital_eclipse_v2 from './20261017_010000_add_digital_eclipse_v2';
import * as migration_20261017_200000_add_gallery_image_to_posts from './20261017_200000_add_gallery_image_to_posts';
import * as migration_20261017_223000_add_harmonic_nexus from './20261017_223000_add_harmonic_nexus';
import * as migration_20261017_232500_add_trousers_painting_eddie_image from './20261017_232500_add_trousers_painting_eddie_image';
import * as migration_20261019_192000_add_nameplate_and_torso_eddie_images from './20261019_192000_add_nameplate_and_torso_eddie_images';
import * as migration_20261019_210000_add_chladni_plate from './20261019_210000_add_chladni_plate';
import * as migration_20261019_220000_add_ink_in_water from './20261019_220000_add_ink_in_water';
import * as migration_20261020_195500_add_head_painting_eddie_image from './20261020_195500_add_head_painting_eddie_image';
import * as migration_20261021_223500_add_head_and_torso_eddie_image from './20261021_223500_add_head_and_torso_eddie_image';
import * as migration_20261022_201500_add_darth_vader_diorama_album from './20261022_201500_add_darth_vader_diorama_album';
import * as migration_20261023_180000_add_more_darth_vader_images from './20261023_180000_add_more_darth_vader_images';
import * as migration_20261024_221500_add_stormtrooper_detailing_image from './20261024_221500_add_stormtrooper_detailing_image';
import * as migration_20261027_222500_add_torso_and_base_assembly_eddie_image from './20261027_222500_add_torso_and_base_assembly_eddie_image';
import * as migration_20261031_012000_add_scenic_base_and_squad_vader_images from './20261031_012000_add_scenic_base_and_squad_vader_images';
import * as migration_20261101_003000_add_3d_house_category_and_images from './20261101_003000_add_3d_house_category_and_images';
import * as migration_20261101_110000_add_view_plan_house_image from './20261101_110000_add_view_plan_house_image';
import * as migration_20261105_221000_add_leatherface_album_and_images from './20261105_221000_add_leatherface_album_and_images';
import * as migration_20261105_231000_add_more_3d_house_images from './20261105_231000_add_more_3d_house_images';
import * as migration_20261108_013000_add_more_leatherface_images from './20261108_013000_add_more_leatherface_images';
import * as migration_20261108_221000_add_zenithal_leatherface_image from './20261108_221000_add_zenithal_leatherface_image';
import * as migration_20261109_203500_add_base_and_apron_leatherface_image from './20261109_203500_add_base_and_apron_leatherface_image';
import * as migration_20261109_230500_rename_leatherface_images from './20261109_230500_rename_leatherface_images';
import * as migration_20261109_231500_rename_eddie_and_vader_images from './20261109_231500_rename_eddie_and_vader_images';
import * as migration_20261109_234000_rename_summer_2026_images from './20261109_234000_rename_summer_2026_images';
import * as migration_20261109_234500_remove_girls_posing_image from './20261109_234500_remove_girls_posing_image';
import * as migration_20261110_230500_add_chainsaw_overhead_leatherface_image from './20261110_230500_add_chainsaw_overhead_leatherface_image';
import * as migration_20261112_204500_add_weathering_blood_leatherface_image from './20261112_204500_add_weathering_blood_leatherface_image';
import * as migration_20261115_012500_add_eyes_teeth_leatherface_image from './20261115_012500_add_eyes_teeth_leatherface_image';
import * as migration_20261116_120000_add_ferrofluid_pickup from './20261116_120000_add_ferrofluid_pickup';
import * as migration_20261117_120000_add_obsidian_shard from './20261117_120000_add_obsidian_shard';
import * as migration_20261122_222000_add_diorama_and_closeup_leatherface_images from './20261122_222000_add_diorama_and_closeup_leatherface_images';
import * as migration_20261210_223500_add_enable_liquid_glass from './20261210_223500_add_enable_liquid_glass';
import * as migration_20261213_001000_add_sculpture_themes from './20261213_001000_add_sculpture_themes';
import * as migration_20261213_003000_retire_homepage_themes from './20261213_003000_retire_homepage_themes';
import * as migration_20261213_005000_add_the_butcher from './20261213_005000_add_the_butcher';

export const migrations = [
  {
    up: migration_20260527_202303.up,
    down: migration_20260527_202303.down,
    name: '20260527_202303',
  },
  {
    up: migration_20260527_203823.up,
    down: migration_20260527_203823.down,
    name: '20260527_203823',
  },
  {
    up: migration_20260527_204729.up,
    down: migration_20260527_204729.down,
    name: '20260527_204729',
  },
  {
    up: migration_20260527_205225.up,
    down: migration_20260527_205225.down,
    name: '20260527_205225',
  },
  {
    up: migration_20260527_205507.up,
    down: migration_20260527_205507.down,
    name: '20260527_205507',
  },
  {
    up: migration_20260527_205655.up,
    down: migration_20260527_205655.down,
    name: '20260527_205655',
  },
  {
    up: migration_20260601_210827_add_seo_fields_to_posts.up,
    down: migration_20260601_210827_add_seo_fields_to_posts.down,
    name: '20260601_210827_add_seo_fields_to_posts',
  },
  {
    up: migration_20260601_212030_add_admin_links_collection.up,
    down: migration_20260601_212030_add_admin_links_collection.down,
    name: '20260601_212030_add_admin_links_collection',
  },
  {
    up: migration_20260616_204349_enable_rls_on_all_tables.up,
    down: migration_20260616_204349_enable_rls_on_all_tables.down,
    name: '20260616_204349_enable_rls_on_all_tables',
  },
  {
    up: migration_20261006_220000_add_categories_collection.up,
    down: migration_20261006_220000_add_categories_collection.down,
    name: '20261006_220000_add_categories_collection',
  },
  {
    up: migration_20261010_193000_add_gallery_collections.up,
    down: migration_20261010_193000_add_gallery_collections.down,
    name: '20261010_193000_add_gallery_collections',
  },
  {
    up: migration_20261010_220000_add_eddie_the_trooper_images.up,
    down: migration_20261010_220000_add_eddie_the_trooper_images.down,
    name: '20261010_220000_add_eddie_the_trooper_images',
  },
  {
    up: migration_20261010_223000_add_more_eddie_images.up,
    down: migration_20261010_223000_add_more_eddie_images.down,
    name: '20261010_223000_add_more_eddie_images',
  },
  {
    up: migration_20261011_003000_add_gallery_albums.up,
    down: migration_20261011_003000_add_gallery_albums.down,
    name: '20261011_003000_add_gallery_albums',
  },
  {
    up: migration_20261011_131500_add_priming_eddie_images.up,
    down: migration_20261011_131500_add_priming_eddie_images.down,
    name: '20261011_131500_add_priming_eddie_images',
  },
  {
    up: migration_20261013_221500_enable_rls_gallery_albums.up,
    down: migration_20261013_221500_enable_rls_gallery_albums.down,
    name: '20261013_221500_enable_rls_gallery_albums',
  },
  {
    up: migration_20261014_200500_add_base_prep_eddie_images.up,
    down: migration_20261014_200500_add_base_prep_eddie_images.down,
    name: '20261014_200500_add_base_prep_eddie_images',
  },
  {
    up: migration_20261015_191000_add_dry_fit_eddie_images.up,
    down: migration_20261015_191000_add_dry_fit_eddie_images.down,
    name: '20261015_191000_add_dry_fit_eddie_images',
  },
  {
    up: migration_20261016_181500_add_grey_primer_eddie_images.up,
    down: migration_20261016_181500_add_grey_primer_eddie_images.down,
    name: '20261016_181500_add_grey_primer_eddie_images',
  },
  {
    up: migration_20261017_000000_add_site_settings_global.up,
    down: migration_20261017_000000_add_site_settings_global.down,
    name: '20261017_000000_add_site_settings_global',
  },
  {
    up: migration_20261017_010000_add_digital_eclipse_v2.up,
    down: migration_20261017_010000_add_digital_eclipse_v2.down,
    name: '20261017_010000_add_digital_eclipse_v2',
  },
  {
    up: migration_20261017_200000_add_gallery_image_to_posts.up,
    down: migration_20261017_200000_add_gallery_image_to_posts.down,
    name: '20261017_200000_add_gallery_image_to_posts',
  },
  {
    up: migration_20261017_223000_add_harmonic_nexus.up,
    down: migration_20261017_223000_add_harmonic_nexus.down,
    name: '20261017_223000_add_harmonic_nexus',
  },
  {
    up: migration_20261017_232500_add_trousers_painting_eddie_image.up,
    down: migration_20261017_232500_add_trousers_painting_eddie_image.down,
    name: '20261017_232500_add_trousers_painting_eddie_image',
  },
  {
    up: migration_20261019_192000_add_nameplate_and_torso_eddie_images.up,
    down: migration_20261019_192000_add_nameplate_and_torso_eddie_images.down,
    name: '20261019_192000_add_nameplate_and_torso_eddie_images',
  },
  {
    up: migration_20261019_210000_add_chladni_plate.up,
    down: migration_20261019_210000_add_chladni_plate.down,
    name: '20261019_210000_add_chladni_plate',
  },
  {
    up: migration_20261019_220000_add_ink_in_water.up,
    down: migration_20261019_220000_add_ink_in_water.down,
    name: '20261019_220000_add_ink_in_water',
  },
  {
    up: migration_20261020_195500_add_head_painting_eddie_image.up,
    down: migration_20261020_195500_add_head_painting_eddie_image.down,
    name: '20261020_195500_add_head_painting_eddie_image',
  },
  {
    up: migration_20261021_223500_add_head_and_torso_eddie_image.up,
    down: migration_20261021_223500_add_head_and_torso_eddie_image.down,
    name: '20261021_223500_add_head_and_torso_eddie_image',
  },
  {
    up: migration_20261022_201500_add_darth_vader_diorama_album.up,
    down: migration_20261022_201500_add_darth_vader_diorama_album.down,
    name: '20261022_201500_add_darth_vader_diorama_album',
  },
  {
    up: migration_20261023_180000_add_more_darth_vader_images.up,
    down: migration_20261023_180000_add_more_darth_vader_images.down,
    name: '20261023_180000_add_more_darth_vader_images',
  },
  {
    up: migration_20261024_221500_add_stormtrooper_detailing_image.up,
    down: migration_20261024_221500_add_stormtrooper_detailing_image.down,
    name: '20261024_221500_add_stormtrooper_detailing_image',
  },
  {
    up: migration_20261027_222500_add_torso_and_base_assembly_eddie_image.up,
    down: migration_20261027_222500_add_torso_and_base_assembly_eddie_image.down,
    name: '20261027_222500_add_torso_and_base_assembly_eddie_image',
  },
  {
    up: migration_20261031_012000_add_scenic_base_and_squad_vader_images.up,
    down: migration_20261031_012000_add_scenic_base_and_squad_vader_images.down,
    name: '20261031_012000_add_scenic_base_and_squad_vader_images',
  },
  {
    up: migration_20261101_003000_add_3d_house_category_and_images.up,
    down: migration_20261101_003000_add_3d_house_category_and_images.down,
    name: '20261101_003000_add_3d_house_category_and_images',
  },
  {
    up: migration_20261101_110000_add_view_plan_house_image.up,
    down: migration_20261101_110000_add_view_plan_house_image.down,
    name: '20261101_110000_add_view_plan_house_image',
  },
  {
    up: migration_20261105_221000_add_leatherface_album_and_images.up,
    down: migration_20261105_221000_add_leatherface_album_and_images.down,
    name: '20261105_221000_add_leatherface_album_and_images',
  },
  {
    up: migration_20261105_231000_add_more_3d_house_images.up,
    down: migration_20261105_231000_add_more_3d_house_images.down,
    name: '20261105_231000_add_more_3d_house_images',
  },
  {
    up: migration_20261108_013000_add_more_leatherface_images.up,
    down: migration_20261108_013000_add_more_leatherface_images.down,
    name: '20261108_013000_add_more_leatherface_images',
  },
  {
    up: migration_20261108_221000_add_zenithal_leatherface_image.up,
    down: migration_20261108_221000_add_zenithal_leatherface_image.down,
    name: '20261108_221000_add_zenithal_leatherface_image',
  },
  {
    up: migration_20261109_203500_add_base_and_apron_leatherface_image.up,
    down: migration_20261109_203500_add_base_and_apron_leatherface_image.down,
    name: '20261109_203500_add_base_and_apron_leatherface_image',
  },
  {
    up: migration_20261109_230500_rename_leatherface_images.up,
    down: migration_20261109_230500_rename_leatherface_images.down,
    name: '20261109_230500_rename_leatherface_images',
  },
  {
    up: migration_20261109_231500_rename_eddie_and_vader_images.up,
    down: migration_20261109_231500_rename_eddie_and_vader_images.down,
    name: '20261109_231500_rename_eddie_and_vader_images',
  },
  {
    up: migration_20261109_234000_rename_summer_2026_images.up,
    down: migration_20261109_234000_rename_summer_2026_images.down,
    name: '20261109_234000_rename_summer_2026_images',
  },
  {
    up: migration_20261109_234500_remove_girls_posing_image.up,
    down: migration_20261109_234500_remove_girls_posing_image.down,
    name: '20261109_234500_remove_girls_posing_image',
  },
  {
    up: migration_20261110_230500_add_chainsaw_overhead_leatherface_image.up,
    down: migration_20261110_230500_add_chainsaw_overhead_leatherface_image.down,
    name: '20261110_230500_add_chainsaw_overhead_leatherface_image',
  },
  {
    up: migration_20261112_204500_add_weathering_blood_leatherface_image.up,
    down: migration_20261112_204500_add_weathering_blood_leatherface_image.down,
    name: '20261112_204500_add_weathering_blood_leatherface_image',
  },
  {
    up: migration_20261115_012500_add_eyes_teeth_leatherface_image.up,
    down: migration_20261115_012500_add_eyes_teeth_leatherface_image.down,
    name: '20261115_012500_add_eyes_teeth_leatherface_image',
  },
  {
    up: migration_20261116_120000_add_ferrofluid_pickup.up,
    down: migration_20261116_120000_add_ferrofluid_pickup.down,
    name: '20261116_120000_add_ferrofluid_pickup',
  },
  {
    up: migration_20261117_120000_add_obsidian_shard.up,
    down: migration_20261117_120000_add_obsidian_shard.down,
    name: '20261117_120000_add_obsidian_shard',
  },
  {
    up: migration_20261122_222000_add_diorama_and_closeup_leatherface_images.up,
    down: migration_20261122_222000_add_diorama_and_closeup_leatherface_images.down,
    name: '20261122_222000_add_diorama_and_closeup_leatherface_images',
  },
  {
    up: migration_20261210_223500_add_enable_liquid_glass.up,
    down: migration_20261210_223500_add_enable_liquid_glass.down,
    name: '20261210_223500_add_enable_liquid_glass',
  },
  {
    up: migration_20261213_001000_add_sculpture_themes.up,
    down: migration_20261213_001000_add_sculpture_themes.down,
    name: '20261213_001000_add_sculpture_themes',
  },
  {
    up: migration_20261213_003000_retire_homepage_themes.up,
    down: migration_20261213_003000_retire_homepage_themes.down,
    name: '20261213_003000_retire_homepage_themes',
  },
  {
    up: migration_20261213_005000_add_the_butcher.up,
    down: migration_20261213_005000_add_the_butcher.down,
    name: '20261213_005000_add_the_butcher',
  },
];
