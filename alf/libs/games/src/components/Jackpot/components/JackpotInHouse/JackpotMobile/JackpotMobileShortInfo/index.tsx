import { memo } from 'react';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { IJackpotNormalized } from '../../../../../../types';
import { OdometerWrapper } from '../../common/OdometerWrapper';
import { JACKPOT_TYPE_TO_IMAGE } from '../../constants';
import { useGetIsJackpotCentsHidden } from '../../useGetIsJackpotCentsHidden';
import { useSetInHouseJackpot } from '../../useSetInHouseJackpot';

import styles from './index.module.css';

export const JackpotMobileShortInfo = memo(
  ({
    jackpotType,
    jackpotInfo
  }: {
    jackpotType: string;
    jackpotInfo: IJackpotNormalized;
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
        className={`${styles.itemWrapper} ${styles[jackpotType]}`}
      >
        <Image
          className={styles.jackpotTypeImage}
          name={JACKPOT_TYPE_TO_IMAGE[jackpotType]}
          alt={jackpotType}
        />
        <Box direction="column" align="end">
          <AText
            size="s"
            breed="B"
            transform="capitalize"
            className={`${styles.typeLabel} ${
              styles[`typeLabel-${jackpotType}`]
            } `}
          >
            {jackpotType}
          </AText>
          <Box align="baseline">
            <AText size="2xl" breed="B" color="txt_color_4">
              <OdometerWrapper
                initialValue={initialValue}
                textRef={amountTextRef}
                isCentsHidden={isJackpotCentsHidden}
                // need key for instant remount (without animation) in case with currency change
                key={`${jackpotType}-${jackpotInfo.convertedCurrency}`}
              />
            </AText>
            <AText
              size="m"
              breed="B"
              color="txt_color_4"
              className={styles.currencySign}
            >
              {c.formatCurrencySymbol(jackpotInfo.convertedCurrency)}
            </AText>
          </Box>
        </Box>
      </Box>
    );
  }
);
