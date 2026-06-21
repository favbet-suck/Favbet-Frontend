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

export const JackpotItemInGameShortInfo = memo(
  ({
    jackpotType,
    jackpotInfo
  }: {
    jackpotType: JackpotType;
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
        align="center"
        justify="start"
        className={styles.itemWrapper}
        data-role="jackpot-item-in-game-short-info"
      >
        <Box
          direction="column"
          align="center"
          data-role="jackpot-item-in-game-short-info-content"
        >
          <Image
            className={styles.jackpotTypeImage}
            name={JACKPOT_TYPE_TO_IMAGE[jackpotType]}
            alt={jackpotType}
            data-role="jackpot-type-image"
          />
          <AText
            size="s"
            breed="B"
            transform="capitalize"
            className={styles[`typeLabel-${jackpotType}`]}
            data-role="jackpot-type-label"
          >
            {jackpotType}
          </AText>
        </Box>
        <Box
          align="baseline"
          className={styles.amountWrapper}
          data-role="jackpot-amount-wrapper"
        >
          <AText
            size="xl"
            breed="B"
            color="txt_color_4"
            data-role="jackpot-amount-odometer-wrapper"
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
            size="m"
            breed="B"
            color="txt_color_4"
            className={styles.currencySign}
            data-role="jackpot-amount-currency"
          >
            {c.formatCurrencySymbol(jackpotInfo.convertedCurrency)}
          </AText>
        </Box>
      </Box>
    );
  }
);
