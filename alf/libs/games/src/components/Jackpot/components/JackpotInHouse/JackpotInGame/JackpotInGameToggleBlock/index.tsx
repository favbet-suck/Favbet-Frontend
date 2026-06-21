import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

type JackpotInGameToggleBlockProps = {
  isJackpotOpened: boolean;
  onToggle: () => void;
};

export const JackpotInGameToggleBlock = ({
  isJackpotOpened,
  onToggle
}: JackpotInGameToggleBlockProps) => {
  const { t } = useI18n();

  return (
    <Box
      className={`${styles.jackpotToggleBlockWrapper}
          ${
            isJackpotOpened
              ? styles.jackpotToggleBlockWrapperOpen
              : styles.jackpotToggleBlockWrapperClosed
          }`}
      onClick={onToggle}
      justify="center"
      data-role="casino-play-jackpot-toggle-block"
    >
      <Box
        className={styles.jackpotToggleTextIconWrapper}
        direction="column"
        margin="m 0 0 0"
        data-role="casino-play-jackpot-toggle-text-icon-wrapper"
      >
        <Icon
          name="icons/general/nav/dropdown-up"
          color="txt_color_4"
          size="xs"
          className={
            isJackpotOpened
              ? styles.jackpotToggleIconOpen
              : styles.jackpotToggleIconClosed
          }
          data-role="casino-play-jackpot-toggle-icon"
        />
        <AText
          breed="BU"
          size="xs"
          color="txt_color_4"
          className={styles.jackpotToggleText}
          data-role="casino-play-jackpot-toggle-text"
        >
          {isJackpotOpened
            ? t('games.jackpot.hideJackpot')
            : t('games.jackpot.showJackpot')}
        </AText>
      </Box>
    </Box>
  );
};
