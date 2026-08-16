import { useState } from "react";
import { assetUrl } from "../lib/assets";

interface MediaImageProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}

export function MediaImage({ src, alt, className = "", eager = false }: MediaImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`media-fallback ${className}`} role="img" aria-label={`${alt}. Media unavailable.`}>
        <span>Media unavailable</span>
      </div>
    );
  }

  return (
    <img
      className={className}
      src={assetUrl(src)}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

interface VideoMediaProps {
  src: string;
  poster?: string;
  label: string;
  className?: string;
  autoPlay?: boolean;
  controls?: boolean;
  loop?: boolean;
  preload?: "none" | "metadata" | "auto";
}

export function VideoMedia({
  src,
  poster,
  label,
  className = "",
  autoPlay = true,
  controls = false,
  loop = true,
  preload = "metadata",
}: VideoMediaProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`media-fallback ${className}`} role="img" aria-label={`${label}. Media unavailable.`}>
        <span>Media unavailable</span>
      </div>
    );
  }

  return (
    <video
      className={className}
      src={assetUrl(src)}
      poster={poster ? assetUrl(poster) : undefined}
      aria-label={label}
      autoPlay={autoPlay}
      muted={autoPlay}
      loop={loop}
      controls={controls}
      playsInline
      preload={preload}
      onCanPlay={(event) => {
        if (autoPlay) void event.currentTarget.play().catch(() => undefined);
      }}
      onError={() => setFailed(true)}
    />
  );
}
