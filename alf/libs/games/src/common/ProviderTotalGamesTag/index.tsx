import { AText, Box } from '@alf/uikit';
import { COLOR_SCHEME_DARK } from '@namespace/helpers';
import { Icon } from '@namespace/icons2';
import { useColorScheme } from '@namespace/themes';

import styles from './index.module.css';

const ProviderTotalGamesTag = ({ totalGames }: { totalGames: number }) => {
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme.selectedColorMode === COLOR_SCHEME_DARK;

  return (
    <Box className={styles.wrapper}>
      <Box className={styles.background} />
      <Box padding="xs 0 xs xs" align="center" gap="xxs">
        <AText
          className={styles.label}
          color="txt_color_1"
          align="center"
          breed="BU"
          size="xs"
        >
          {totalGames}
        </AText>
        <Icon
          size="2xs"
          name="icons/general/nav/next-nav"
          color={isDark ? 'btn_primary_txt_color_2' : 'btn_primary_txt_color_1'}
          className={styles.icon}
        />
      </Box>
    </Box>
  );
};

export default ProviderTotalGamesTag;
