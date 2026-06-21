import {
  ImgHTMLAttributes,
  ReactElement,
  SyntheticEvent,
  useEffect,
  useRef,
  useState
} from 'react';
import clsx from 'clsx';
import { isEmpty, noop } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import { useCalcSrcSets } from './useCalcSrcSets';
import { getFileBaseAndExtension } from './utils';

import styles from './index.module.css';

type ResponsiveImageProps = {
  src?: string;
  onError?: (event: SyntheticEvent<HTMLImageElement, Event>) => void;
  srcSetUnitsType?: 'x' | 'w';
  sizes?: string;
  sizesRange?: string;
  alt?: string;
  fullWidth?: boolean;
} & Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  'src' | 'onError' | 'alt' | 'sizes'
>;

export const ResponsiveImage = ({
  src = '',
  onError = noop,
  srcSetUnitsType = 'x', // 'x' | 'w'
  sizes, // used only with 'w' units
  sizesRange = '256-3840', // used only with 'w' units
  alt = '',
  fullWidth = false,
  ...props
}: ResponsiveImageProps): ReactElement | null => {
  const [srcFileBase, srcExtension] = getFileBaseAndExtension(src);
  const { responsiveImageConfig } = useOtherSettings();
  const {
    isEnabled = false,
    isLocalhostAllowed = false,
    isGifEnabled = false
  } = responsiveImageConfig || {};

  const isFeatureEnabled =
    isEnabled &&
    (!window.location.host.includes('localhost') || isLocalhostAllowed) &&
    !window.location.host.includes('prod.bid');

  const [isPictureLoadError, setIsPictureLoadError] = useState(false);
  const pictureImgRef = useRef<HTMLImageElement | null>(null);

  const srcSets = useCalcSrcSets({
    srcSetUnitsType,
    srcFileBase,
    srcExtension,
    sizesRange,
    sizes,
    isFeatureEnabled
  });

  const isSafari = Boolean(
    navigator.userAgent.match(/Version\/[\d.]+.*Safari/)
  );

  const handlePictureLoadError = () => setIsPictureLoadError(true);

  const handleSecondLoadError = (e: SyntheticEvent<HTMLImageElement, Event>) =>
    onError(e);

  useEffect(() => {
    // Safari loads both src img and source srcSet img. setting src after inital render fixes issue
    if (
      isSafari &&
      !isEmpty(pictureImgRef.current) &&
      pictureImgRef.current &&
      !pictureImgRef.current.src &&
      src
    ) {
      pictureImgRef.current.src = src;
    }
  }, [src, isSafari]);

  if (!src) {
    return null;
  }

  return isPictureLoadError ||
    (srcExtension === 'gif' && !isGifEnabled) ||
    !isFeatureEnabled ? (
    <img onError={handleSecondLoadError} src={src} alt={alt} {...props} />
  ) : (
    <picture className={clsx([fullWidth && styles.fullWidth])}>
      <>
        {srcSets.map(({ imgType, srcSet }) => (
          <source type={imgType} sizes={sizes} srcSet={srcSet} key={imgType} />
        ))}
      </>
      <img
        sizes={sizes}
        onError={handlePictureLoadError}
        alt={alt}
        ref={pictureImgRef}
        {...(isSafari ? {} : { src })}
        {...props}
      />
    </picture>
  );
};
