import jwt from 'jsonwebtoken';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import path from 'path';
import { buildConfig } from 'payload';
import { fileURLToPath } from 'url';
import { s3Storage } from '@payloadcms/storage-s3';
import { Categories } from './src/collections/Categories';
import { Posts } from './src/collections/Posts';
import { AdminLinks } from './src/collections/AdminLinks';
import { GalleryCategories } from './src/collections/GalleryCategories';
import { GalleryAlbums } from './src/collections/GalleryAlbums';
import { GalleryImages } from './src/collections/GalleryImages';
import { SiteSettings } from './src/globals/SiteSettings';

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: 'users',
    importMap: {
      baseDir: path.resolve(dirname),
    },
    components: {
      actions: ['/src/components/studio/StudioNav#StudioActions'],
      views: {
        dashboard: {
          Component: '/src/components/studio/StudioDashboard#StudioDashboard',
        },
        appearance: {
          Component: '/src/components/studio/StudioViews#AppearanceView',
          path: '/appearance',
          meta: { title: 'Appearance | vonporat.com' },
        },
        analytics: {
          Component: '/src/components/studio/StudioViews#AnalyticsView',
          path: '/analytics',
          meta: { title: 'Analytics | vonporat.com' },
        },
        workbench: {
          Component: '/src/components/WorkbenchViewWrapper#WorkbenchViewWrapper',
          path: '/workbench',
          meta: {
            title: 'Workbench Assistant — vonporat.com',
          },
        },
        sitemap: {
          Component: '/src/components/SitemapViewWrapper#SitemapViewWrapper',
          path: '/sitemap',
          meta: {
            title: 'Site Architecture & Map — vonporat.com',
          },
        },
        galleryMetrics: {
          Component: '/src/components/GalleryMetricsViewWrapper#GalleryMetricsViewWrapper',
          path: '/gallery-metrics',
          meta: {
            title: 'Gallery Storage Metrics — vonporat.com',
          },
        },
      },
      beforeLogin: [
        '/src/components/GoogleLoginButton#GoogleLoginButton',
      ],
      beforeNavLinks: [
        '/src/components/studio/StudioNav#StudioNav',
      ],
      afterNavLinks: [
        '/src/components/studio/StudioNav#StudioTools',
      ],
    },
  },
  collections: [
    Posts,
    Categories,
    {
      slug: 'media',
      admin: {
        group: 'Editorial',
      },
      upload: true,
      fields: [
        {
          name: 'alt',
          type: 'text',
          required: true,
        },
      ],
    },
    GalleryImages,
    GalleryAlbums,
    GalleryCategories,
    AdminLinks,
    {
      slug: 'users',
      admin: {
        group: 'System',
        useAsTitle: 'email',
      },
      auth: {
        strategies: [
          {
            name: 'google-oauth-strategy',
            authenticate: async ({ headers, payload }) => {
              try {
                const cookieHeader = headers.get('cookie') || '';
                const cookies = cookieHeader.split(';').reduce((acc, cookie) => {
                  const [name, ...value] = cookie.trim().split('=');
                  if (name && value) {
                    acc[name] = value.join('=');
                  }
                  return acc;
                }, {});
                const token = cookies['payload-token'];
                if (!token) return { user: null };

                const decoded = jwt.verify(token, payload.secret);
                if (!decoded || !decoded.id) return { user: null };

                const user = await payload.findByID({
                  collection: 'users',
                  id: decoded.id,
                });

                if (user) {
                  user.collection = 'users';
                  return { user };
                }
              } catch (err) {
                // If token is expired or invalid, treat gracefully as unauthenticated session
                if (err?.name !== 'TokenExpiredError' && err?.name !== 'JsonWebTokenError') {
                  console.error('Authentication strategy error:', err);
                }
              }
              return { user: null };
            }
          }
        ]
      },
      fields: [],
    },
  ],
  globals: [
    SiteSettings,
  ],
  editor: lexicalEditor({}),
  secret: process.env.PAYLOAD_SECRET || 'a-very-secure-secret-placeholder-change-this',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
    push: false,
  }),
  plugins: [
    s3Storage({
      collections: {
        media: true,
      },
      bucket: process.env.SUPABASE_S3_BUCKET || '',
      config: {
        credentials: {
          accessKeyId: process.env.SUPABASE_S3_ACCESS_KEY_ID || '',
          secretAccessKey: process.env.SUPABASE_S3_SECRET_ACCESS_KEY || '',
        },
        endpoint: process.env.SUPABASE_S3_ENDPOINT || '',
        region: 'us-east-1',
        forcePathStyle: true,
      },
    }),
  ],
});
