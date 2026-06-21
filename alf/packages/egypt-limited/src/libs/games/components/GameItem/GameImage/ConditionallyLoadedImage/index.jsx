import { useIsLazyLoadDisabled } from '@alf/uikit';
import { LazyResponsiveImage } from '@namespace/common';
import { CachedImage } from '@namespace/lite-mode';

const withConditionalCachedImage =
  (Component) =>
  ({ FallbackComponent, ...props }) => {
    const isLazyLoadDisabled = useIsLazyLoadDisabled();

    if (!isLazyLoadDisabled) {
      return <Component {...props} />;
    }

    return (
      <CachedImage
        showLoadIcon={false}
        Component={Component}
        FallbackComponent={FallbackComponent}
        {...props}
      />
    );
  };

export const ConditionallyLoadedImage =
  withConditionalCachedImage(LazyResponsiveImage);
