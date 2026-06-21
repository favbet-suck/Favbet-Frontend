import { Fragment, useMemo, useState } from 'react';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { IS_PRERENDER } from '@namespace/helpers';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

const getIconSize = (isFiat, isDesktop) => {
  if (isFiat) {
    return isDesktop ? 18 : 22.5;
  }
  return isDesktop ? 32 : 40;
};

export const AvailableNetworks = ({ className = '', visibleCount = 7 }) => {
  const { t } = useI18n();
  const { crypto, footer } = useOtherSettings();
  const { wallets = [] } = crypto;
  const { fiatCurrencies = [] } = footer;

  const { isDesktop } = useDeviceStore();
  const [isExpanded, setIsExpanded] = useState(IS_PRERENDER);

  const normalizedFiatCurrencies = fiatCurrencies.map((fiatCurrency) => ({
    ...fiatCurrency,
    isFiat: true
  }));

  const merged = normalizedFiatCurrencies.concat(wallets);

  const toggleExpand = () => setIsExpanded((prev) => !prev);

  const preparedItems = useMemo(() => {
    return (
      <>
        {merged
          .slice(0, isExpanded ? merged.length : visibleCount)
          .map(({ currency, link, isFiat }) => {
            const size = getIconSize(isFiat, isDesktop);
            const image = (
              <Box
                className={
                  isFiat ? styles.fiatIconWrapper : styles.cryptoIconWrapper
                }
                align="center"
                justify="center"
              >
                <img
                  width={size}
                  height={size}
                  loading="lazy"
                  src={
                    isFiat
                      ? `/minio/footer/fiat/${currency}.svg`
                      : `/minio/currencies/wallets/${currency}.svg`
                  }
                  alt={currency}
                />
              </Box>
            );
            if (link) {
              return (
                <LocalizedLink
                  key={currency}
                  to={link}
                  className={styles.iconLink}
                >
                  {image}
                </LocalizedLink>
              );
            }
            return <Fragment key={currency}>{image}</Fragment>;
          })}

        <Box onClick={toggleExpand} className={styles.expandButton}>
          <Icon
            name={`icons/general/${isExpanded ? 'collapse' : 'expand'}`}
            className={styles.expandIcon}
            fill="auto"
          />
        </Box>
      </>
    );
  }, [merged, isExpanded, isDesktop]);

  if (isEmpty(merged)) {
    return null;
  }

  return (
    <Box
      justify="center"
      direction="column"
      className={clsx(styles.wrapper, className)}
    >
      <AText
        size="m"
        color="footer_txt_2"
        className={styles.title}
        transform="uppercase"
      >
        {t('footer.availableNetwork.title')}
      </AText>
      <Box wrap={true} gap="m" className={styles.wrapperNetworksIcon}>
        {preparedItems}
      </Box>
    </Box>
  );
};
