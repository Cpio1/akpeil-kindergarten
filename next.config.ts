import type { NextConfig } from "next";

/**
 * Префикс адреса сайта. На GitHub Pages сайт открывается по адресу
 * https://cpio1.github.io/akpeil-kindergarten/, поэтому workflow передаёт
 * NEXT_PUBLIC_BASE_PATH=/akpeil-kindergarten. Локально (npm run dev / build без переменной)
 * сайт работает из корня. Если подключить собственный домен — оставить переменную пустой.
 */
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");

const nextConfig: NextConfig = {
  // Статический экспорт: `next build` складывает готовый сайт в папку out/.
  output: "export",
  basePath,
  // /akpeil-kindergarten/ → index.html без редиректа на стороне сервера.
  trailingSlash: true,
  env: {
    // Год сборки — для статического HTML футера (в браузере заменяется на текущий).
    NEXT_PUBLIC_BUILD_YEAR: String(new Date().getFullYear()),
    NEXT_PUBLIC_BASE_PATH: basePath,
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
