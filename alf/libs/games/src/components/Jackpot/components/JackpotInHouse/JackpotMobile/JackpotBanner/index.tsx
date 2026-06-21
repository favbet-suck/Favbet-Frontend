import { useState } from 'react';
import { isEmpty } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { useComponentConfig } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { TotalJackpotType } from '../../../../../../types';
import { InHouseJackpotsTotalCounter } from '../InHouseJackpotsTotalCounter';

import styles from './index.module.css';

export const JackpotBanner = ({
  totalJackpot,
  onClick = () => {},
  classNames = {}
}: {
  totalJackpot: TotalJackpotType;
  onClick?: () => void;
  classNames?: Record<string, string>;
}) => {
  const [isOdometerReady, setIsOdometerReady] = useState(false);
  const { t, c } = useI18n();
  const {
    inhouseJackpotImage,
    inhouseJackpotImageTablet
  }: { inhouseJackpotImage?: string; inhouseJackpotImageTablet?: string } =
    useComponentConfig();
  const { isTablet } = useDeviceStore();
  const { bannerWrapper = '' } = classNames;

  const actualInhouseJackpotImage =
    isTablet && inhouseJackpotImageTablet
      ? inhouseJackpotImageTablet
      : inhouseJackpotImage;

  return (
    <Box
      className={`${styles.wrapper} ${bannerWrapper}`}
      justify="center"
      onClick={onClick}
      data-role="jackpot-banner"
    >
      <img
        className={styles.jackpotBackgroundImage}
        src={actualInhouseJackpotImage}
        alt="in-house jackpot"
        data-role="jackpot-banner-img"
      />
      <Box
        direction="column"
        className={styles.jackpotBannerWrapper}
        data-role="jackpot-banner-container-wrapper"
      >
        <Box padding="0 0 xs 0">
          <AText
            className={styles.jackpotBannerLabel}
            breed="BU"
            color="accent_color_3"
            align="center"
            data-role="jackpot-banner-text"
          >
            {isOdometerReady && t('games.jackpot.houseJackpot')}
          </AText>
        </Box>
        <Box
          align="baseline"
          padding="xxs 0 0 0"
          data-role="jackpot-banner-amounts-wrapper"
        >
          <AText
            className={styles.jackpotBannerAmount}
            breed="BU"
            align="center"
            color="txt_color_4"
            data-role="jackpot-banner-amount-text"
          >
            {!isEmpty(totalJackpot) && (
              <InHouseJackpotsTotalCounter
                setIsOdometerReady={setIsOdometerReady}
                totalJackpot={totalJackpot}
              />
            )}
          </AText>
          <AText
            className={styles.jackpotBannerCurrency}
            breed="BU"
            color="txt_color_4"
            data-role="jackpot-banner-currency-text"
          >
            {isOdometerReady &&
              c.formatCurrencySymbol(totalJackpot.convertedCurrency)}
          </AText>
        </Box>
      </Box>
    </Box>
  );
};
