import type { NextConfig } from 'next';

import { withSentryConfig } from '@sentry/nextjs/config';
import type { Configuration } from 'webpack';

const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true'
});

const SITE_URL = 'https://raminrezaei.se';

// These domains serve the same deployment. Without a redirect Google indexes each one
// as a separate copy of the site and splits its ranking between them.
const DUPLICATE_HOSTS: ReadonlyArray<string> = [
  'www.raminrezaei.se',
  'raminrezaei.ir',
  'www.raminrezaei.ir',
  'ramiin.se',
  'www.ramiin.se'
];

const ADPLIST_IMAGE_HOSTS: ReadonlyArray<string> = [
  'adplist-bucket.s3.amazonaws.com',
  'adplist-bucket.s3.us-east-2.amazonaws.com'
];

const config: NextConfig = {
  reactStrictMode: true,
  reactCompiler: true,

  // Performance
  compress: true,
  generateEtags: true,
  poweredByHeader: false,
  productionBrowserSourceMaps: false,

  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000, // 1 year
    // Profile photos of ADPList mentees
    remotePatterns: ADPLIST_IMAGE_HOSTS.map((hostname) => ({
      hostname,
      protocol: 'https' as const,
      pathname: '/media/profile_photos/**'
    })),
    // SVGs in this project are imported as React components via @svgr/webpack;
    // no SVGs flow through next/image, so the SVG bypass is locked off.
    dangerouslyAllowSVG: false
  },

  experimental: {
    // `typescript` resolves to the TS 6.0 API compat package (see package.json), not TS 7's
    // own `tsc` binary, so the build-time type checker needs the classic compiler API path.
    useTypeScriptCli: false,
    optimizePackageImports: [
      'require-in-the-middle',
      'import-in-the-middle',
      'date-fns',
      'clsx',
      'motion',
      'react-toastify',
      'react-hook-form',
      '@next/third-parties',
      'web-vitals'
    ]
  },

  turbopack: {
    root: __dirname
  },

  webpack(config: Configuration, { dev }) {
    config.module = config.module || { rules: [] };
    config.module.rules = config.module.rules || [];
    config.module.rules.push({
      test: /\.svg$/i,
      issuer: /\.[jt]sx?$/,
      use: [
        {
          loader: '@svgr/webpack',
          options: {
            icon: true,
            svgoConfig: {
              plugins: [
                {
                  name: 'preset-default',
                  params: {
                    overrides: {
                      removeViewBox: false
                    }
                  }
                }
              ]
            }
          }
        }
      ]
    });

    return config;
  },

  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()'
          }
        ]
      },
      {
        source: '/api/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          {
            key: 'Access-Control-Allow-Methods',
            value: 'GET,OPTIONS,PATCH,DELETE,POST,PUT'
          },
          {
            key: 'Access-Control-Allow-Headers',
            value:
              'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
          }
        ]
      },
      // The CV PDF is updated infrequently; let browsers and CDNs cache it for a year.
      {
        source: '/:file(.*\\.pdf)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }]
      },
      {
        source: '/feed.xml',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400'
          },
          { key: 'Content-Type', value: 'application/rss+xml; charset=utf-8' }
        ]
      }
    ];
  },

  async redirects() {
    return [
      ...DUPLICATE_HOSTS.map((host) => ({
        permanent: true,
        source: '/:path*',
        destination: `${SITE_URL}/:path*`,
        has: [{ type: 'host' as const, value: host.replaceAll('.', '\\.') }]
      })),
      { permanent: true, source: '/about', destination: '/about-me' },
      { permanent: true, source: '/contact', destination: '/contact-me' },
      { permanent: true, source: '/skills', destination: '/journey' },
      { permanent: true, source: '/experiences', destination: '/journey' },
      { permanent: true, source: '/educations', destination: '/journey' },
      { permanent: true, source: '/resume.pdf', destination: '/' },
      {
        permanent: true,
        source: '/random-sex-position',
        destination: 'https://ramiiin.ir/random-sex-position/'
      },
      {
        permanent: true,
        source: '/csv-row-printer',
        destination: 'https://ramiiin.ir/csv-row-printer/'
      }
    ];
  }
};

export default withSentryConfig(withBundleAnalyzer(config), {
  org: 'ramin-zone',
  silent: !process.env.CI,
  project: 'personal-site',
  widenClientFileUpload: true,
  webpack: {
    automaticVercelMonitors: true,
    treeshake: { removeDebugLogging: true }
  }
});
