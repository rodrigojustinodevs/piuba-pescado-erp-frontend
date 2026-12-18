import type { NextConfig } from 'next';

const isDev = process.env.NODE_ENV !== 'production';

// CSP compatível com Next (scripts inline de hidratação). Endurecer com nonces é evolução futura.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
  ...(isDev
    ? []
    : [
        { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
      ]),
];

const nextConfig: NextConfig = {
  // O E2E usa outra pasta para o build não derrubar um `pnpm start` em execução.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  poweredByHeader: false,
  redirects() {
    // URL antiga (com erro de digitação) mantida para favoritos e links já compartilhados.
    return Promise.resolve([
      {
        source: '/company/stocks-transations',
        destination: '/company/stock-transactions',
        permanent: true,
      },
    ]);
  },
  headers() {
    return Promise.resolve([{ source: '/:path*', headers: securityHeaders }]);
  },
};

export default nextConfig;
