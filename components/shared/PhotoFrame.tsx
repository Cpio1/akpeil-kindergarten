import Image from "next/image";
import type { CSSProperties } from "react";
import type { Photo } from "@/lib/photos";
import { CameraIcon } from "./Icons";
import { Flower, Star } from "./Decor";

/*
 * Подложка-облако. Контур — объединение восьми кругов (крупные сверху, плоские снизу),
 * все впадины между ними скруглены дугой радиуса 18, поэтому фигурный и низ, и верх.
 * Координаты — в системе VIEWBOX; облако занимает x 10…436, y 22…384.
 */
const CLOUD_PATH =
  "M68.6 140.6A80 80 0 0 1 161.2 71.1A18 18 0 0 0 178.9 63.5A96 96 0 0 1 348.7 86.4A18 18 0 0 0 363.7 98.4A70 70 0 0 1 418.9 198.7A18 18 0 0 0 421.7 218.6A56 56 0 0 1 383 311.9A18 18 0 0 0 366.4 325.9A62 62 0 0 1 272.4 364.1A18 18 0 0 0 250.2 366.2A64 64 0 0 1 152.8 355.5A18 18 0 0 0 131.7 348.6A58 58 0 0 1 54.5 286.7A18 18 0 0 0 44.3 268.2A60 60 0 0 1 55.1 155.9A18 18 0 0 0 68.6 140.6Z";
/** С запасом под второй слой, смещённый на (12, 14). */
const VIEWBOX = { x: 4, y: 16, w: 450, h: 388 };
/** Зеркальное отражение облака относительно его собственного центра (x = 223). */
const MIRROR = "matrix(-1 0 0 1 446 0)";
/** Квадрат логотипа 250 × 250 по центру облака: отступы со всех сторон, ничего не касается краёв. */
const LOGO = { x: 97, y: 76, size: 250 };

const pct = (value: number, total: number) => `${((value / total) * 100).toFixed(3)}%`;
const viewBox = `${VIEWBOX.x} ${VIEWBOX.y} ${VIEWBOX.w} ${VIEWBOX.h}`;

/** Маска в форме облака — для настоящих фотографий (main-page.jpg и т. п.), которые заполняют облако. */
function cloudMask(mirrored: boolean): CSSProperties {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" preserveAspectRatio="none"><path d="${CLOUD_PATH}"${
    mirrored ? ` transform="${MIRROR}"` : ""
  }/></svg>`;
  const url = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  return { maskImage: url, WebkitMaskImage: url, maskSize: "100% 100%", WebkitMaskSize: "100% 100%" };
}

type CloudFrameProps = {
  photo: Photo | null;
  alt: string;
  /** Подпись заглушки, пока фотография не добавлена. */
  pendingLabel: string;
  sizes: string;
  /** Ширина и отступы композиции (классы Tailwind). Высота задаётся пропорцией облака. */
  className?: string;
  eager?: boolean;
  /** Отразить облако по горизонтали — чтобы два раздела не повторяли друг друга. */
  mirrored?: boolean;
  /** Компактная версия для телефона: звёздочки меньше. */
  compact?: boolean;
};

/**
 * Логотип или фотография на мягкой подложке-облаке: светло-абрикосовый слой со сдвигом
 * вниз-вправо, белое облако с деликатной тенью и тонким контуром, звёздочки по краям.
 * Логотип (fit: contain) стоит целиком по центру с отступами; фото (cover) обрезается по облаку.
 */
export function CloudFrame({
  photo,
  alt,
  pendingLabel,
  sizes,
  className = "",
  eager = false,
  mirrored = false,
  compact = false,
}: CloudFrameProps) {
  const contain = photo?.fit === "contain";
  const transform = mirrored ? MIRROR : undefined;
  const star = compact ? "size-3.5" : "size-5";
  const starSmall = compact ? "size-2.5" : "size-3.5";

  return (
    <div className={`relative aspect-[450/388] ${className}`}>
      <svg viewBox={viewBox} aria-hidden="true" focusable="false" className="pointer-events-none absolute inset-0 size-full overflow-visible">
        {/* Второй тонкий слой: тот же контур, смещён вниз и вправо */}
        <g transform="translate(12 14)">
          <path d={CLOUD_PATH} transform={transform} fill="#FFE2CC" />
        </g>
        <path
          d={CLOUD_PATH}
          transform={transform}
          fill="#FFFFFF"
          stroke="#F6D9C4"
          strokeWidth="1.5"
          style={{ filter: "drop-shadow(0 8px 14px rgb(214 140 90 / 0.2))" }}
        />
      </svg>

      {photo && contain ? (
        <div
          className="absolute"
          style={{
            left: pct(LOGO.x - VIEWBOX.x, VIEWBOX.w),
            top: pct(LOGO.y - VIEWBOX.y, VIEWBOX.h),
            width: pct(LOGO.size, VIEWBOX.w),
            height: pct(LOGO.size, VIEWBOX.h),
          }}
        >
          <Image
            src={photo.src}
            alt={alt}
            fill
            sizes={sizes}
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : undefined}
            className="object-contain"
          />
        </div>
      ) : (
        <div className="absolute inset-0 overflow-hidden" style={cloudMask(mirrored)}>
          {photo ? (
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
      )}

      {/* Компактные звёздочки — в свободных углах вокруг облака, не на логотипе */}
      <Star className={`absolute top-[9%] left-0 animate-twinkle ${star}`} color="#F6C453" />
      <Star className={`absolute top-[3%] right-[3%] animate-twinkle [animation-delay:-1.5s] ${starSmall}`} color="#F47C60" />
      <Star className={`absolute right-[9%] bottom-[1%] animate-twinkle [animation-delay:-2.6s] ${star}`} color="#A8C69F" />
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
      <Flower className={`absolute ${compact ? "bottom-3 left-3 size-6" : "bottom-[18%] left-[18%] size-10"}`} />
      <span className="relative grid size-12 place-items-center rounded-full bg-milk text-terracotta-deep shadow-soft">
        <CameraIcon className="size-6" />
      </span>
      <span className="relative text-sm font-semibold text-cocoa">{label}</span>
    </div>
  );
}
