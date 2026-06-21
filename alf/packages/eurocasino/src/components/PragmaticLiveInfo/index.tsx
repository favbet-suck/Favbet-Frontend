import { noop } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { IGameLiveData } from '@namespace/games/src/types/gameTypes';
import { CURRENCY_CODE_TO_SYMBOL } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

type PragmaticLiveInfoProps = {
  pragmaticLiveData: IGameLiveData;
  currency: keyof typeof CURRENCY_CODE_TO_SYMBOL;
  defaultCurrency: keyof typeof CURRENCY_CODE_TO_SYMBOL;
  splitNumber: (value: number | string) => string | void;
};

export const PragmaticLiveInfo = ({
  pragmaticLiveData = {},
  currency,
  defaultCurrency,
  splitNumber = noop
}: PragmaticLiveInfoProps) => {
  const { c } = useI18n();
  const { seatsAvailable, minBet, maxBet } = pragmaticLiveData;

  return (
    <Box className={styles.pragmaticContainer}>
      <Box direction="column" align="start" gap="xxs">
        {Boolean(seatsAvailable) && (
          <Box gap="xxs" className={styles.liveDataItem}>
            <Icon
              size="xs"
              color="txt_color_4"
              name="icons/general/state/seats4"
              className={styles.liveDataItemIcon}
            />
            <AText
              color="txt_color_4"
              breed="R"
              className={styles.liveDataItemText}
            >
              {seatsAvailable}
            </AText>
          </Box>
        )}
        {(minBet || maxBet) && (
          <Box gap="xxs" className={styles.liveDataItem}>
            <Icon
              size="xs"
              color="txt_color_4"
              name="icons/general/state/casino-hold"
              className={styles.liveDataItemIcon}
            />
            <AText
              color="txt_color_4"
              breed="R"
              className={styles.liveDataItemText}
            >
              {`${
                minBet && maxBet
                  ? `${splitNumber(minBet)} - ${splitNumber(maxBet)}`
                  : splitNumber(minBet || '') || splitNumber(maxBet || '')
              } 
              `}
              {c.formatCurrencySymbol(currency || defaultCurrency)}
            </AText>
          </Box>
        )}
      </Box>
    </Box>
  );
};
