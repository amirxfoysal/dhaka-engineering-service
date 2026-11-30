import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { toWebpPath, bannerSrcSet, isLocalRasterPath } from '../utils/imageDelivery';

type Props = {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  sizes?: string;
  /** High-priority LCP image */
  priority?: boolean;
  loading?: 'lazy' | 'eager';
  style?: CSSProperties;
};

function joinClass(...parts: Array<string | false | undefined>) {
  return parts.filter(Boolean).join(' ');
}

export function OptimizedImage({
  src,
  alt,
  className,
  width,
  height,
  sizes,
  priority = false,
  loading,
  style,
}: Props) {
  const resolvedLoading = loading ?? (priority ? 'eager' : 'lazy');
  const fetchPriority: 'high' | undefined = priority ? 'high' : undefined;
  const webp = isLocalRasterPath(src) ? toWebpPath(src) : null;
  const webpSrcSet = bannerSrcSet(src, 'webp');
  const jpgSrcSet = bannerSrcSet(src, 'jpg');
  const imgRef = useRef<HTMLImageElement>(null);
  // Eager/priority images (e.g. logo) paint immediately; lazy media fades in after decode.
  const [loaded, setLoaded] = useState(() => priority || resolvedLoading === 'eager');

  useEffect(() => {
    if (priority || resolvedLoading === 'eager') {
      setLoaded(true);
      return;
    }
    setLoaded(false);
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src, priority, resolvedLoading]);

  const markLoaded = () => setLoaded(true);
  const imgClassName = joinClass(className, 'media-fade', loaded && 'is-loaded');

  const imgProps = {
    ref: imgRef,
    src,
    alt,
    className: imgClassName,
    width,
    height,
    sizes,
    loading: resolvedLoading,
    decoding: (priority ? 'sync' : 'async') as 'sync' | 'async',
    onLoad: markLoaded,
    onError: markLoaded,
    style,
    ...(fetchPriority ? { fetchPriority } : {}),
  };

  if (webp || webpSrcSet) {
    return (
      <picture>
        {webpSrcSet ? (
          <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
        ) : webp ? (
          <source type="image/webp" srcSet={webp} />
        ) : null}
        {jpgSrcSet ? <source type="image/jpeg" srcSet={jpgSrcSet} sizes={sizes} /> : null}
        <img {...imgProps} />
      </picture>
    );
  }

  return <img {...imgProps} />;
}
