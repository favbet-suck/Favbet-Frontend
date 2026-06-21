import { AText, Box } from '@alf/uikit';

import styles from './index.module.css';

export const Score = ({ result = '' }) => {
  const finalResults = result?.match(/\d+:\d+/g);

  return (
    <Box className={styles.scoreBlock}>
      {(finalResults || []).map((el, i) => {
        const currentColumn = el !== 'undefined' ? el.split(':') : '';
        const key = i;

        return (
          <Box
            direction="column"
            padding="0 xs 0 0"
            align="center"
            key={`result-score-${key}`}
          >
            <AText breed={i > 0 ? 'RU' : 'BU'} size="s" color="po_txt_color_1">
              {currentColumn[0]}
            </AText>
            <AText breed={i > 0 ? 'RU' : 'BU'} size="s" color="po_txt_color_1">
              {currentColumn[1]}
            </AText>
          </Box>
        );
      })}
    </Box>
  );
};
