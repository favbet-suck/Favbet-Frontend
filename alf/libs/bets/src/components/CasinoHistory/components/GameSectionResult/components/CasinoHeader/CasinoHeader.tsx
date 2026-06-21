import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';
import type { CasinoHeaderProps } from '../../../../types';

import styles from '../../index.module.css';

export const CasinoHeader = ({
  gameName,
  providerName,
  date,
  titleClass,
  iconClass,
  headerClass,
  dateWidthClassName,
  casinoHistoryHeaderDate = '',
  isNeedClock = true
}: CasinoHeaderProps) => {
  return (
    <Box
      justify="between"
      className={`${styles.containerHeader} ${headerClass}`}
      align="center"
    >
      <AText
        className={titleClass}
        data-role="casino-history-item-header-provider"
      >
        {providerName && `${providerName} | `}
        <b>{gameName}</b>
      </AText>
      <Box
        className={clsx(styles.dateWidth, dateWidthClassName)}
        gap="xs"
        align="center"
      >
        {isNeedClock && (
          <Icon
            className={iconClass}
            size="xs"
            name="icons/general/item/clock-bets"
            color="po_txt_color_1"
          />
        )}
        <AText
          className={clsx(titleClass, casinoHistoryHeaderDate)}
          data-role="casino-history-item-header-date"
          breed="R"
          size="s"
          color="po_txt_color_1"
        >
          {date}
        </AText>
      </Box>
    </Box>
  );
};
