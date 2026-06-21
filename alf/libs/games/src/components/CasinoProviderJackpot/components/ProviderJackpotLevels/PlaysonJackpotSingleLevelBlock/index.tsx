import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useHandleImageLoad } from '../../../../../hooks';
import { OdometerWrapper } from '../../../../Jackpot/components/JackpotInHouse/common/OdometerWrapper';
import { useJackpotCounterOdometer } from '../../../hooks/useJackpotCounterOdometer';
import { PlaysonJackpotSingleLevelBlockProps } from '../../../types';
import { jackpotLevelToImageMap } from '../jackpotLevelToImageMap';

import styles from './index.module.css';

export const PlaysonJackpotSingleLevelBlock = ({
  value,
  currency,
  levelIndex,
  jackpotIdentifier
}: PlaysonJackpotSingleLevelBlockProps) => {
  const { c } = useI18n();
  const { handleImageLoad, isImageLoaded } = useHandleImageLoad();
  const odometerTextRef = useJackpotCounterOdometer({
    jackpotIdentifier,
    jackpotValue: value
  });

  const JackpotCounter = (
    <Box
      className={styles.jackpotLevelCounter}
      data-role="provider-jackpot-level-counter-container"
    >
      <OdometerWrapper initialValue={Number(value)} textRef={odometerTextRef} />
    </Box>
  );

  const imgSrc = jackpotLevelToImageMap[jackpotIdentifier]?.[levelIndex];

  return (
    <Box className={styles.jackpotLevelBlockWrapper}>
      <img
        draggable="false"
        src={imgSrc}
        alt="provider-jackpot-level-block"
        width="100%"
        height="100%"
        data-role="provider-jackpot-level-block"
        onLoad={handleImageLoad}
        className={styles.jackpotLogo}
      />
      {isImageLoaded && (
        <Box
          className={styles.jackpotLevelCounterWrapper}
          data-role="provider-jackpot-level-counter-wrapper"
          gap="s"
        >
          {JackpotCounter}
          <AText
            className={styles.currencySign}
            data-role="jackpot-widget-card-total-counter-currency"
          >
            {c.formatCurrencySymbol(currency)}
          </AText>
        </Box>
      )}
    </Box>
  );
};
