import { ComponentProps, memo, Suspense } from 'react';
import { clsx } from 'clsx';
import { useGetThemeIcons } from '@namespace/themes';
import { IconsMap, iconsMap } from '../icons';

import styles from './index.module.css';

interface Props extends ComponentProps<'svg'> {
  'data-role'?: string;
  name: keyof IconsMap | string;
}

// TODO: name suggestions doesn't work because we need to make a typization for theme at first.
//       and then we will have and ability to suggest theme icons as well as default icons
export const IconSVGComponent = memo(
  ({ name, 'data-role': dataRole, className, ...props }: Props) => {
    const iconsSet = useGetThemeIcons();
    const mergedIcons = { ...iconsMap, ...iconsSet };
    const Component = mergedIcons[name as keyof typeof mergedIcons];

    if (!Component) {
      return null;
    }

    return (
      <Suspense
        fallback={
          <div
            className={clsx(styles.box, className)}
            style={{ backgroundColor: 'transparent' }}
          />
        }
      >
        <Component
          data-role={dataRole && `${dataRole}`}
          className={className}
          {...props}
        />
      </Suspense>
    );
  }
);

IconSVGComponent.displayName = 'IconSVGComponent';
