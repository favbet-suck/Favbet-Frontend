import { AText, Box } from '@alf/uikit';
import { useGetGameGoBack } from '@namespace/games';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const PlayHeader = ({ game, serviceURL }) => {
  const { name } = game;

  const goBack = useGetGameGoBack(serviceURL, undefined, false);
  return (
    <Box align="center" justify="between" className={styles.header} gap="ms">
      <Box align="center">
        <Icon
          name="icons/general/nav/left"
          color="txt_color_1"
          size="s"
          className={styles.backButton}
          onClick={goBack}
        />
        <AText
          component="h1"
          breed="B"
          size="xl"
          color="txt_color_1"
          className={styles.name}
        >
          {name}
        </AText>
      </Box>
    </Box>
  );
};
