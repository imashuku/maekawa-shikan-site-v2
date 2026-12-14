import type { ImgHTMLAttributes } from "react";
import { optimizedImages } from "@/lib/optimized-images";

type Asset = {
  width: number;
  height: number;
  variants: readonly { src: string; width: number }[];
  avifVariants?: readonly { src: string; width: number }[];
};
const assets: Record<string, Asset> = optimizedImages;

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet" | "sizes" | "alt"> & {
  src: string;
  alt: string;
  fill?: boolean;
  priority?: boolean;
  sizes?: string;
};

/** Prebuilt responsive images: Workers does not run the Next.js image optimizer. */
export default function OptimizedImage({
  src, alt, fill = false, priority = false, sizes = "100vw", width, height, style,
  loading = priority ? "eager" : "lazy", fetchPriority = priority ? "high" : undefined, ...props
}: Props) {
  const asset = assets[src];
  const variants = asset?.variants;
  // srcSet lets the browser fetch one appropriately sized file, without a second fallback preload.
  const image = (
    // eslint-disable-next-line @next/next/no-img-element -- Images are resized and encoded ahead of deployment.
    <img
      {...props}
      src={variants?.[variants.length - 1].src ?? src}
      srcSet={variants?.map((variant) => `${variant.src} ${variant.width}w`).join(", ")}
      sizes={variants ? sizes : undefined}
      alt={alt}
      width={width ?? asset?.width}
      height={height ?? asset?.height}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      style={fill ? { position: "absolute", inset: 0, width: "100%", height: "100%", ...style } : style}
    />
  );
  return asset?.avifVariants ? (
    <picture>
      <source
        type="image/avif"
        srcSet={asset.avifVariants.map((variant) => `${variant.src} ${variant.width}w`).join(", ")}
        sizes={sizes}
      />
      {image}
    </picture>
  ) : image;
}
