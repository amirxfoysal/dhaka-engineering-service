import { useEffect, useRef, useState } from 'react';
import {
  Building2,
  Snowflake,
  Zap,
  WashingMachine,
  Cog,
  DoorClosed,
} from 'lucide-react';
import {
  isBuiltInServiceIcon,
  type BuiltInServiceIconId,
  type ServiceIconId,
} from '../data/services';
import { isUploadedMediaUrl } from '../utils/imageUpload';

const map: Record<BuiltInServiceIconId, typeof Snowflake> = {
  ac: Snowflake,
  electrical: Zap,
  lift: DoorClosed,
  appliances: WashingMachine,
  motor: Cog,
  commercial: Building2,
};

type Props = {
  type: ServiceIconId;
  size?: number;
  className?: string;
  objectPosition?: string;
};

export function ServiceIcon({ type, size = 28, className, objectPosition }: Props) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  const isCustom = isUploadedMediaUrl(type) && !isBuiltInServiceIcon(type);

  useEffect(() => {
    if (!isCustom) return;
    setLoaded(false);
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [type, isCustom]);

  if (isCustom) {
    return (
      <img
        ref={imgRef}
        src={type}
        alt=""
        width={size}
        height={size}
        className={
          className
            ? `service-icon-img media-fade${loaded ? ' is-loaded' : ''} ${className}`
            : `service-icon-img media-fade${loaded ? ' is-loaded' : ''}`
        }
        style={{
          width: size,
          height: size,
          ...(objectPosition ? { objectPosition } : {}),
        }}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
      />
    );
  }

  const Icon = isBuiltInServiceIcon(type) ? map[type] : Cog;
  return <Icon size={size} className={className} strokeWidth={2} />;
}
