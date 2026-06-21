import { AText, Box } from '@alf/uikit';
import { IJackpotNormalized, JackpotType } from '../../../../../../types';
import { JackpotDetailsInfoColumn } from '../../common/JackpotDetailsInfoColumn';

import styles from './index.module.css';

export const JackpotItemDetails = ({
  jackpotType,
  jackpotInfo
}: {
  jackpotType: JackpotType;
  jackpotInfo: IJackpotNormalized;
}) => {
  return (
    <Box
      className={styles.wrapperForBorder}
      data-role="jackpot-item-details-wrapper"
    >
      <Box
        className={styles.contentWrapper}
        direction="column"
        data-role="jackpot-item-details-content-wrapper"
      >
        <AText
          breed="BU"
          color="txt_color_4"
          size="2xl"
          data-role="jackpot-item-details-content-jackpot-type"
        >
          {jackpotType}
        </AText>
        <JackpotDetailsInfoColumn jackpotInfo={jackpotInfo} />
      </Box>
    </Box>
  );
};
