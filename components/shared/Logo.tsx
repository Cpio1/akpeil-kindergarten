import Image from "next/image";
import { assetPath } from "@/lib/base-path";

/** Логотип садика (public/images/logo.png, прозрачный фон). Размер задаётся классом, например size-12. */
export function Logo({ className = "", eager = false }: { className?: string; eager?: boolean }) {
  return (
    <Image
      src={assetPath("/images/logo.png")}
      alt=""
      width={96}
      height={96}
      loading={eager ? "eager" : "lazy"}
      className={`object-contain ${className}`}
    />
  );
}
