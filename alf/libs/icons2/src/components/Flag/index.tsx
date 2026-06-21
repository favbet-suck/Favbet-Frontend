import { ComponentProps, ReactElement, useEffect, useState } from 'react';
import PropTypes from 'prop-types';
// TODO: remove comment when prettier will be updated
import type {
  FlagCountryId,
  FlagCountryISO,
  FlagCountryName
} from '@namespace/flags-icons/types';
import { useIsMounted } from '@namespace/helpers';
import { FlagIconSize } from '../../../types';
import { getFlagIconAsync, getFlagId } from './utils';

import styles from './index.module.css';

interface Props extends ComponentProps<'div'> {
  flagId?: FlagCountryId;
  iso?: FlagCountryISO;
  name?: FlagCountryName;
  size?: FlagIconSize;
  className?: string;
  'data-role'?: string;
}

export const Flag = ({
  flagId,
  iso,
  name,
  size,
  'data-role': dataRole,
  className = '',
  ...rest
}: Props) => {
  const [renderFlag, setRenderFlag] = useState<ReactElement | null>(null);
  const isMounted = useIsMounted();
  useEffect(() => {
    let isCancelled = false;
    const countryName = name
      ? (name.replace(/\s/g, '') as FlagCountryName)
      : undefined;
    const byId = flagId || flagId === 0;
    const flag = byId ? flagId : getFlagId({ iso, name: countryName });

    if (flag || flag === 0) {
      getFlagIconAsync(flag)
        .then((module) => {
          /*
            omg func component need set in state already render func,
            or this component in setState will do render by self
          */
          if (!isCancelled && module) {
            const RenderFlag = module;
            setRenderFlag(<RenderFlag />);
          }
          return module;
        })
        .catch((e) => {
          console.error(`Failed to load flag ${flag}:`, e);
        });
    }

    return () => {
      isCancelled = true;
    };
  }, [flagId, iso, name]);

  if (!isMounted && window.IS_SSR) {
    return null;
  }

  return (
    <div
      {...rest}
      className={`${styles.flag} ${size ? styles[size] : ''} ${className}`}
      data-role={(flagId && `flag-${flagId}`) || dataRole}
    >
      {renderFlag || <div className={styles.flag} />}
    </div>
  );
};

Flag.propTypes = {
  /**
   * some BE id
   */
  flagId: PropTypes.number,
  /**
   * string like UA RU EN
   */
  iso: PropTypes.string,
  name: PropTypes.string,
  size: PropTypes.oneOf(['s', 'sm', 'm', 'l']),
  className: PropTypes.string
};
