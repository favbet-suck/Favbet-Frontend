import {
  ComponentProps,
  CSSProperties,
  FC,
  ReactElement,
  ReactEventHandler,
  ReactNode
} from 'react';
import {
  DelayMethod,
  LazyLoadComponent as LazyLoadComponentRaw,
  ScrollPosition
} from 'react-lazy-load-image-component';
import { useIsLazyLoadDisabled } from '@alf/uikit';
import { ResponsiveImage } from '../../common/ResponsiveImage';

type LazyLoadOptions = {
  beforeLoad?: () => unknown;
  className?: string;
  sizes?: string;
  delayMethod?: DelayMethod;
  delayTime?: number;
  height?: string;
  width?: string;
  placeholder?: ReactElement;
  scrollPosition?: ScrollPosition;
  style?: CSSProperties;
  threshold?: number;
  useIntersectionObserver?: boolean;
  visibleByDefault?: boolean;
  onLoad?: ReactEventHandler<HTMLImageElement>;
  onError?: ReactEventHandler<HTMLImageElement>;
  'data-role'?: string;
  children: ReactNode;
};

type ResponsiveImageProps = ComponentProps<typeof ResponsiveImage>;

type PropsType = ResponsiveImageProps & LazyLoadOptions;

const LazyLoadComponent: FC<PropsType> = (props) => (
  <LazyLoadComponentRaw {...props} />
);

export const LazyResponsiveImage: FC<PropsType> = (props: PropsType) => {
  const {
    beforeLoad,
    className,
    delayMethod,
    delayTime,
    height,
    placeholder,
    scrollPosition,
    style,
    threshold,
    useIntersectionObserver,
    visibleByDefault,
    width,
    sizes,
    ...imgProps
  } = props;
  const isLazyLoadDisabled = useIsLazyLoadDisabled();
  const finalVisibleByDefault = isLazyLoadDisabled ? true : visibleByDefault;

  return (
    <LazyLoadComponent
      beforeLoad={beforeLoad}
      delayMethod={delayMethod}
      delayTime={delayTime}
      placeholder={placeholder}
      scrollPosition={scrollPosition}
      // width and height are actually valid props for LazyLoadComponent
      // without them image fetch starts only when the whole image block is visible
      width={width}
      height={height}
      style={style}
      threshold={threshold}
      useIntersectionObserver={useIntersectionObserver}
      visibleByDefault={finalVisibleByDefault}
    >
      <ResponsiveImage
        className={className}
        sizes={sizes}
        style={style}
        height={height}
        width={width}
        {...imgProps}
      />
    </LazyLoadComponent>
  );
};
