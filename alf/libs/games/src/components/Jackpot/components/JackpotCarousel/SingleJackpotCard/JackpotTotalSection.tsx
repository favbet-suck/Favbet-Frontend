import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useColorScheme } from '@namespace/themes';
import { useGetProviderJackpotCoef, useSetJackpot } from '../../../../../hooks';
import { formatAmount } from '../../../../../utils';
import { getProviderTotalJackpotTimeout } from '../../../../CasinoProviderJackpot/helpers';
import { OdometerWrapper } from '../../JackpotInHouse/common/OdometerWrapper';
import { BlurryGradientBoxWrapper } from '../BlurryGradientBoxWrapper';

import styles from './index.module.css';

export const JackpotTotalSection = ({
  jackpotIdentifier,
  currentWin,
  currency
}: {
  jackpotIdentifier: string;
  currentWin: string | number;
  currency: string;
}) => {
  const { c } = useI18n();
  const jackpotCoef = useGetProviderJackpotCoef(jackpotIdentifier);
  const { isDarkModeEnabled } = useColorScheme();

  const delay = getProviderTotalJackpotTimeout();

  const odometerTextRef = useSetJackpot({
    initialValue: Number(currentWin),
    formatTotal: formatAmount,
    step: 0.03 * jackpotCoef,
    delay,
    isSkipImmediateSetOnUpdate: true,
    isAddSpacesToJackpotAmount: false
  });

  const JackpotCounter = (
    <Box
      className={styles.singleJackpotWidgetCardJackpotAmountText}
      data-role="jackpot-widget-card-total-counter-container"
    >
      <OdometerWrapper
        initialValue={Number(currentWin)}
        textRef={odometerTextRef}
      />
    </Box>
  );

  return (
    <Box
      className={styles.singleJackpotWidgetCardJackpotTotalSection}
      data-role="jackpot-widget-card-total-section"
    >
      <AText
        breed="BU"
        size="l"
        color="accent_color_3"
        data-role="jackpot-widget-card-total-title"
      >
        Jackpot total
      </AText>
      <BlurryGradientBoxWrapper>
        <Box
          className={clsx([
            styles.singleJackpotWidgetCardJackpotAmountSection,
            isDarkModeEnabled &&
              styles.singleJackpotWidgetCardJackpotAmountSectionDark
          ])}
          data-role="jackpot-widget-card-total-counter-wrapper"
        >
          {JackpotCounter}
          <AText
            className={styles.singleJackpotWidgetCardJackpotAmountText}
            data-role="jackpot-widget-card-total-counter-currency"
          >
            {c.formatCurrencySymbol(currency)}
          </AText>
        </Box>
      </BlurryGradientBoxWrapper>
    </Box>
  );
};
