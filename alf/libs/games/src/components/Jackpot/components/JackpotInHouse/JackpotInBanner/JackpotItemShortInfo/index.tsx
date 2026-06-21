import { memo } from 'react';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { IJackpotNormalized, JackpotType } from '../../../../../../types';
import { OdometerWrapper } from '../../common/OdometerWrapper';
import { JACKPOT_TYPE_TO_IMAGE } from '../../constants';
import { useGetIsJackpotCentsHidden } from '../../useGetIsJackpotCentsHidden';
import { useSetInHouseJackpot } from '../../useSetInHouseJackpot';

import styles from './index.module.css';

export const JackpotItemShortInfo = memo(
  ({
    jackpotType,
    jackpotInfo,
    className
  }: {
    jackpotType: JackpotType;
    jackpotInfo: IJackpotNormalized;
    className?: string;
  }) => {
    const { c } = useI18n();
    const isJackpotCentsHidden = useGetIsJackpotCentsHidden();
    const { initialValue, amountTextRef } = useSetInHouseJackpot({
      jackpotType,
      amount: Number(jackpotInfo.convertedAmount),
      amountCoef: jackpotInfo.amountCoef,
      refreshRate: jackpotInfo.refreshRate
    });

    return (
      <Box
        justify="between"
        align="center"
        className={`${styles.itemWrapper} ${styles[jackpotType]} ${className}`}
        data-role="jackpot-item-short-info"
      >
        <Image
          className={styles.jackpotTypeImage}
          name={JACKPOT_TYPE_TO_IMAGE[jackpotType]}
          alt={jackpotType}
          data-role="jackpot-item-short-info-image"
        />
        <Box
          direction="column"
          align="end"
          data-role="jackpot-item-short-info-jackpot-type-wrapper"
        >
          <AText
            size="s"
            breed="B"
            transform="capitalize"
            className={`${styles.typeLabel} ${
              styles[`typeLabel-${jackpotType}`]
            } `}
            data-role="jackpot-item-short-info-jackpot-type"
          >
            {jackpotType}
          </AText>
          <Box
            align="baseline"
            data-role="jackpot-item-short-info-amount-wrapper"
          >
            <AText
              size="3xl"
              breed="B"
              color="txt_color_4"
              data-role="jackpot-item-short-info-amount-container"
            >
              <OdometerWrapper
                initialValue={initialValue}
                textRef={amountTextRef}
                isCentsHidden={isJackpotCentsHidden}
                // need key for instant remount (without animation) in case with currency change
                key={`${jackpotType}-${jackpotInfo.convertedCurrency}`}
              />
            </AText>
            <AText
              size="l"
              breed="B"
              color="txt_color_4"
              className={styles.currencySign}
              data-role="jackpot-item-short-info-currency"
            >
              {c.formatCurrencySymbol(jackpotInfo.convertedCurrency)}
            </AText>
          </Box>
        </Box>
      </Box>
    );
  }
);
