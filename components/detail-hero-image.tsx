import Image, { type ImageProps } from "next/image";

export function DetailHeroImage({src, alt}: Pick<ImageProps, "src" | "alt">) {
  return <span className="detail-hero-media">
    <Image src={src} alt={alt} fill
      sizes="(max-width: 416px) calc(100vw - 32px), (max-width: 720px) 384px, (max-width: 1060px) 36vw, 384px"
      preload />
  </span>;
}
