/** Префикс адреса сайта (например, "/akpeil-kindergarten" на GitHub Pages, "" — в корне домена). */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Добавляет basePath к пути файла из public/. next/image не делает этого сам,
 * поэтому все локальные картинки нужно пропускать через эту функцию.
 */
export function assetPath(src: string): string {
  if (!src.startsWith("/") || src.startsWith("//")) return src;
  return `${basePath}${src}`;
}
