import { forwardRef } from 'react';
import clsx from 'clsx';
import { LocalizedLink } from '@namespace/i18n';
import ProviderImage from './components/ProviderImage';
import ProviderTag from './components/ProviderTag';

import styles from './index.module.css';

export const ProviderItem = forwardRef(
  (
    {
      providerLogo,
      providerName,
      providerColoredLogo,
      label,
      id,
      tag,
      onClick,
      link,
      tagsConfig,
      classNames = {},
      showProvidersTags = false
    },
    ref
  ) => {
    const { providerWrapperClassName = '', providerLogoClassName = '' } =
      classNames;

    return (
      <LocalizedLink
        to={link}
        className={clsx(styles.providerItem, providerWrapperClassName)}
        onClick={() => onClick(id)}
        key={`${label}-${id}`}
        role="presentation"
        ref={ref}
      >
        {showProvidersTags && (
          <ProviderTag
            tag={tag}
            tagsConfig={tagsConfig}
            className={styles.tag}
          />
        )}

        <ProviderImage
          label={label}
          providerName={providerName}
          providerLogo={providerLogo}
          providerColoredLogo={providerColoredLogo}
          classNames={{
            providerLogoClassName: clsx(
              styles.providerImage,
              providerLogoClassName
            )
          }}
        />
      </LocalizedLink>
    );
  }
);
