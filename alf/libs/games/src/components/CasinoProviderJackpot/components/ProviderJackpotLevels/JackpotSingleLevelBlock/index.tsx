import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useHandleImageLoad } from '../../../../../hooks';
import { OdometerWrapper } from '../../../../Jackpot/components/JackpotInHouse/common/OdometerWrapper';
import { useJackpotCounterOdometer } from '../../../hooks/useJackpotCounterOdometer';
import { JackpotSingleLevelBlockProps } from '../../../types';
import { jackpotLevelToImageMap } from '../jackpotLevelToImageMap';

import styles from './index.module.css';

export const JackpotSingleLevelBlock = ({
  value,
  currency,
  levelIndex,
  jackpotIdentifier
}: JackpotSingleLevelBlockProps) => {
  const { c } = useI18n();
  const { handleImageLoad, isImageLoaded } = useHandleImageLoad();

  const odometerTextRef = useJackpotCounterOdometer({
    jackpotIdentifier,
    jackpotValue: value
  });

  const JackpotCounter = (
    <Box data-role="provider-jackpot-level-counter-container">
      <OdometerWrapper initialValue={Number(value)} textRef={odometerTextRef} />
    </Box>
  );

  const imgSrc = jackpotLevelToImageMap[jackpotIdentifier]?.[levelIndex];

  return (
    <Box
      className={clsx([
        styles.jackpotLevelBlockWrapper,
        styles[`jackpot_${jackpotIdentifier.split(' ').join('')}`]
      ])}
      data-role="provider-jackpot-level-block"
    >
      <img
        draggable="false"
        src={imgSrc}
        alt="provider-jackpot-level-img"
        width="100%"
        height="100%"
        data-role="provider-jackpot-level-img"
        onLoad={handleImageLoad}
      />
      {isImageLoaded && (
        <Box
          className={styles.jackpotLevelCounterWrapper}
          data-role="provider-jackpot-level-counter-wrapper"
          gap="xs"
        >
          {JackpotCounter}
          <Box data-role="jackpot-widget-card-total-counter-currency">
            {c.formatCurrencySymbol(currency)}
          </Box>
        </Box>
      )}
    </Box>
  );
};
