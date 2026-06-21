import { AText, Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

const EmptyBetSlip = ({ text, additionalText, AdditionalLink = null }) => (
  <Box
    data-role="betslip-empty-status-user"
    direction="column"
    align="center"
    className={styles.betSlipEmpty}
  >
    <Icon
      name="icons/nav_menu/sports"
      color="bg_color_5"
      className={styles.betSlipEmptyIcon}
    />
    <AText
      data-role="betslip-empty-status-user-text"
      breed="BU"
      size="l"
      color="betslip_txt_color_1"
      className={styles.betSlipEmptyText}
    >
      {text}
    </AText>
    <AText
      data-role="betslip-empty-status-user-additional-text"
      size="l"
      color="betslip_txt_color_1"
      align="center"
      className={styles.additionalBetSlipEmptyText}
    >
      {additionalText}
    </AText>
    {AdditionalLink && <AdditionalLink />}
  </Box>
);

export default EmptyBetSlip;
