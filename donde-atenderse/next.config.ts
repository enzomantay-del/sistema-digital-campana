import type { NextConfig } from "next";

/**
 * Desarrollo (`next dev`) y deploy (`npm run build`) usan `.next`.
 * Solo `npm run preview` compila en `.next-prod` para no pisar el dev local.
 */
const esBuildProduccion = process.env.NEXT_BUILD_DIR === "prod";

const refDeploy =
  process.env.COMMIT_REF?.trim() ||
  process.env.DEPLOY_ID?.trim() ||
  process.env.VERCEL_GIT_COMMIT_SHA?.trim() ||
  "local";

const nextConfig: NextConfig = {
  distDir: esBuildProduccion ? ".next-prod" : ".next",
  env: {
    NEXT_PUBLIC_ESTAMPA_DESPLIEGUE: refDeploy.slice(0, 12),
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "4mb",
    },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(self)" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
        ],
      },
    ];
  },
};

export default nextConfig;
