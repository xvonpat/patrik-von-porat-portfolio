import type { GlobalConfig } from 'payload';

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  admin: {
    group: 'System',
  },
  access: {
    read: () => true,
    update: ({ req: { user } }) => Boolean(user),
  },
  fields: [
    {
      name: 'homepageBackground',
      label: 'Homepage Background Theme',
      type: 'select',
      defaultValue: 'harmonic-nexus',
      required: true,
      options: [
        {
          label: 'Harmonic Nexus (3D Cymatic Strings & Attractor Field — Signature)',
          value: 'harmonic-nexus',
        },
        {
          label: 'The Unfinished (Marble, Wire and Dust)',
          value: 'the-unfinished',
        },
        {
          label: 'The Butcher (Painted Resin and Copper)',
          value: 'the-butcher',
        },
        {
          label: 'Obsidian Monolith (Fractured Volcanic Glass)',
          value: 'obsidian-monolith',
        },
        {
          label: 'Obsidian Shard (Volcanic Glass)',
          value: 'obsidian-shard',
        },
        {
          label: 'Contour Flow (S-Valley River & Rolling Ridges — Option B)',
          value: 'contour-flow',
        },
      ],
      admin: {
        description: 'Select the interactive 3D background theme displayed on the homepage hero.',
      },
    },
    {
      name: 'enableLiquidGlass',
      label: 'Enable Liquid Glass UI (Obsidian Noir)',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description:
          'Activate WebGL2 refracting Liquid Glass surfaces in Obsidian Noir styling across cards, navigation, and buttons. Disable to use the standard smoked-glass CSS styling.',
      },
    },
  ],
};
