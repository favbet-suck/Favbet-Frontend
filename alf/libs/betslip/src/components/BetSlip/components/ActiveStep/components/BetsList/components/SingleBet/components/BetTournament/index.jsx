import { AText, Box } from '@alf/uikit';
import { SportIcon } from '@namespace/icons2';

import styles from './index.module.css';

const BetTournament = ({ tournamentTitle, sportId }) => (
  <Box align="center" padding="xs s" className={styles.header}>
    <SportIcon
      color="betslip_txt_color_1"
      sportId={sportId}
      className={styles.sportIcon}
      size="xs"
    />
    <AText
      size="s"
      breed="RU"
      color="betslip_txt_color_1"
      className={styles.tournament}
    >
      {tournamentTitle}
    </AText>
  </Box>
);

export default BetTournament;
