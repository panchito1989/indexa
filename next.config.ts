import type { NextConfig } from "next";
// Import relativo: next.config no resuelve el alias "@/".
import { REDIRECCIONES_LEGACY } from "./src/lib/redireccionesLegacy";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // 301 de URLs del sitio anterior y de landings fusionadas (ver el módulo).
  // Next evalúa redirects antes del middleware, así que no pasan por él.
  redirects: async () => [...REDIRECCIONES_LEGACY],
  // ffmpeg-static resuelve la ruta de su binario en runtime — si el bundler lo
  // empaqueta, la ruta queda rota ("\ROOT\...\ffmpeg.exe ENOENT"). Externo +
  // incluir el binario en el trace de las DOS rutas que lo usan (Vercel).
  serverExternalPackages: ["ffmpeg-static", "msedge-tts"],
  outputFileTracingIncludes: {
    "/api/creative/scene": ["./node_modules/ffmpeg-static/ffmpeg*"],
    "/api/creative/stitch": ["./node_modules/ffmpeg-static/ffmpeg*"],
    "/api/creative/long/render": ["./node_modules/ffmpeg-static/ffmpeg*", "./assets/fonts/**"],
    "/api/creative/long/stitch": ["./node_modules/ffmpeg-static/ffmpeg*"],
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com",
      },
      {
        protocol: "https",
        hostname: "*.googleusercontent.com",
      },
    ],
    formats: ["image/avif", "image/webp"],
  },
  headers: async () => [
    {
      source: "/(.*)",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        { key: "Content-Security-Policy", value: "default-src 'self'; script-src 'self' 'unsafe-inline' https://apis.google.com https://www.googletagmanager.com https://www.google-analytics.com https://js.stripe.com https://www.gstatic.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob: https://firebasestorage.googleapis.com https://*.googleusercontent.com https://*.google-analytics.com https://*.googletagmanager.com https://*.fal.media; media-src 'self' blob: https://*.fal.media; connect-src 'self' https://*.googleapis.com https://*.firebaseio.com https://*.stripe.com https://business-api.tiktok.com https://graph.facebook.com https://generativelanguage.googleapis.com https://www.google-analytics.com https://www.googletagmanager.com https://region1.google-analytics.com wss://*.firebaseio.com https://indexa-production-7aeb.up.railway.app; frame-src https://js.stripe.com https://hooks.stripe.com; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'" },
      ],
    },
    {
      source: "/llms.txt",
      headers: [
        { key: "Content-Type", value: "text/plain; charset=utf-8" },
        { key: "Cache-Control", value: "public, max-age=86400" },
      ],
    },
  ],
};

export default nextConfig;
