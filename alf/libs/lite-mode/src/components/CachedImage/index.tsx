import React, { ReactElement, useEffect, useRef } from 'react';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { LoadIcon } from '../../common/LoadIcon';
import { useLiteMode } from '../../hooks/useLiteMode';
import { liteModeActions } from '../../store/actions';
import { useLiteModeStore } from '../../store/store';
import { fetchImage } from './utils/fetchImage';

export interface CachedImageProps
  extends React.ImgHTMLAttributes<HTMLImageElement> {
  showLoadIcon?: boolean;
  src: string;
  alt: string;
  FallbackComponent?: ReactElement;
  Component?: React.ElementType;
}

const PLACEHOLDER_IMAGE_SRC = '/images/background/lightmodeFallback.png';

const CachedImageComponent: React.FC<CachedImageProps> = ({
  src,
  alt,
  FallbackComponent,
  showLoadIcon = true,
  Component = 'img',
  ...rest
}) => {
  const cache = useLiteModeStore(
    (s) => s.imageCache[src] || { objectUrl: null, fetchTried: false }
  );
  const { errorNotification } = useNotifications();
  const prevObjectUrl = useRef<string | null>(null);
  const { t } = useI18n();

  useEffect(() => {
    let isMounted = true;
    fetchImage({
      src,
      cacheMode: 'only-if-cached',
      onResult: ({ objectUrl, fetchTried }) => {
        if (isMounted) {
          liteModeActions.SET_IMAGE_CACHE(src, { objectUrl, fetchTried });
          if (objectUrl) {
            prevObjectUrl.current = objectUrl;
          }
        }
      }
    });
    return () => {
      isMounted = false;
      if (prevObjectUrl.current) {
        URL.revokeObjectURL(prevObjectUrl.current);
        prevObjectUrl.current = null;
        liteModeActions.CLEAR_IMAGE_CACHE(src);
      }
    };
  }, [src]);

  const handleLoadFromNetwork = async (e: React.MouseEvent<SVGSVGElement>) => {
    e.preventDefault();
    await fetchImage({
      src,
      cacheMode: 'default',
      onResult: ({ objectUrl, fetchTried }) => {
        liteModeActions.SET_IMAGE_CACHE(src, { objectUrl, fetchTried });
        if (objectUrl) {
          prevObjectUrl.current = objectUrl;
        }
      },
      onError: () => errorNotification?.(t('web.lite.mode.download.failed'))
    });
  };

  if (cache.objectUrl) {
    return <Component src={cache.objectUrl} alt={alt} {...rest} />;
  }

  if (FallbackComponent) {
    return FallbackComponent;
  }

  return (
    <>
      {showLoadIcon && cache.fetchTried && (
        <LoadIcon handleClick={handleLoadFromNetwork} />
      )}
      {/* That logic helps to avoid fetching the placeholder when the image is being fetched */}
      {!cache.objectUrl && cache.fetchTried && (
        <img src={PLACEHOLDER_IMAGE_SRC} alt={alt} {...rest} />
      )}
    </>
  );
};

export const CachedImage = (props: CachedImageProps): ReactElement | null => {
  const liteMode = useLiteMode();

  const { src, alt, Component = 'img', ...rest } = props;

  if (!liteMode) {
    return <Component src={src} alt={alt} {...rest} />;
  }

  return <CachedImageComponent {...props} />;
};
