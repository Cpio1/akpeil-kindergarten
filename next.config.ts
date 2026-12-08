import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Статический экспорт: `next build` складывает готовый сайт в папку out/.
  output: "export",
  // Сайт работает от корня собственного домена (akpeilfz.edu.kz, см. public/CNAME),
  // поэтому basePath и assetPrefix не задаются: ресурсы лежат по адресам /_next/…, /images/….
  // Каждая страница — папка с index.html: статический хостинг отдаёт её без редиректов.
  trailingSlash: true,
  env: {
    // Год сборки — для статического HTML футера (в браузере заменяется на текущий).
    NEXT_PUBLIC_BUILD_YEAR: String(new Date().getFullYear()),
  },
  images: {
    // На статическом хостинге нет сервера оптимизации изображений: файлы отдаются как есть.
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
