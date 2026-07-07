import type { NextConfig } from "next";

// Имя репозитория для GitHub Pages передаётся окружением (см. .github/workflows/deploy.yml):
// NEXT_PUBLIC_BASE_PATH="/<repo>" — локальная разработка работает без него.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  ...(basePath
    ? {
        basePath,
        assetPrefix: basePath,
      }
    : {}),
};

export default nextConfig;
