import Image from "next/image";
import type { Photo } from "@/lib/photos";
import { CameraIcon } from "./Icons";
import { Flower } from "./Decor";

type PhotoFrameProps = {
  photo: Photo | null;
  alt: string;
  /** Подпись заглушки, пока фотография не добавлена. */
  pendingLabel: string;
  sizes: string;
  /** Форма и размеры рамки (классы Tailwind / .shape-*). */
  className?: string;
  eager?: boolean;
  /** Внутренний отступ для режима contain, чтобы логотип не касался скруглённых краёв рамки. */
  containPadding?: string;
};

/**
 * Фотография раздела в фигурной рамке. Заполняет рамку (object-cover) с индивидуальной
 * точкой кадрирования. Если файла нет, показывает аккуратную заглушку без битых картинок.
 */
export function PhotoFrame({
  photo,
  alt,
  pendingLabel,
  sizes,
  className = "",
  eager = false,
  containPadding = "p-[8%]",
}: PhotoFrameProps) {
  const contain = photo?.fit === "contain";
  return (
    <div className={`relative overflow-hidden bg-surface ${className}`}>
      {photo && contain ? (
        <div className={`absolute inset-0 ${containPadding}`}>
          <div className="relative size-full">
            <Image
              src={photo.src}
              alt={alt}
              fill
              sizes={sizes}
              loading={eager ? "eager" : "lazy"}
              fetchPriority={eager ? "high" : undefined}
              className="object-contain"
              style={{ objectPosition: photo.position }}
            />
          </div>
        </div>
      ) : photo ? (
        <Image
          src={photo.src}
          alt={alt}
          fill
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          className="object-cover"
          style={{ objectPosition: photo.position }}
        />
      ) : (
        <PhotoPlaceholder label={pendingLabel} />
      )}
    </div>
  );
}

export function PhotoPlaceholder({ label, compact = false }: { label: string; compact?: boolean }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-apricot-mist p-4 text-center"
    >
      {/* Большие рамки уже окружены декоративным солнцем, поэтому внутри — только цветок. */}
      <Flower className={`absolute ${compact ? "bottom-3 left-3 size-6" : "bottom-[10%] left-[12%] size-10"}`} />
      <span className="relative grid size-12 place-items-center rounded-full bg-milk text-terracotta-deep shadow-soft">
        <CameraIcon className="size-6" />
      </span>
      <span className="relative text-sm font-semibold text-cocoa">{label}</span>
    </div>
  );
}
