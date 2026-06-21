import { AText, Box } from '@alf/uikit';
import { LINE_VIEW } from '../../../../../../../constants';
import { useEventField } from '../../../../../../../store';

import styles from './index.module.css';

const MarketCount = ({ eventId, lineView, wrapperProps = {} }) => {
  const marketCount = useEventField(eventId, 'marketCount');

  return (
    <Box
      data-role="market-count"
      flex="0 0 56px"
      justify="center"
      align="center"
      right="s"
      className={`${styles.more} ${lineView ? styles[lineView] : ''}`}
      {...wrapperProps}
    >
      {lineView === LINE_VIEW.TABLE ? (
        <AText
          data-role="market-count-number"
          size="m"
          color="outcome_btn_txt"
          className={styles.marketCount}
          dir="ltr"
        >
          {`+${marketCount}`}
        </AText>
      ) : (
        <AText
          data-role="market-count-number"
          breed="B"
          size="m"
          color="outcome_btn_txt"
          dir="ltr"
        >
          {`+${marketCount}`}
        </AText>
      )}
    </Box>
  );
};

export default MarketCount;
