import { AText, Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const PragmaticLiveInfo = ({ pragmaticLiveData = {} }) => {
  const { totalSeatedPlayers = null } = pragmaticLiveData;
  if (!totalSeatedPlayers) {
    return null;
  }
  return (
    <Box
      gap="xxs"
      component="span"
      align="center"
      className={styles.pragmaticContainer}
    >
      <Icon
        size="2xs"
        color="accent_color_6"
        name="icons/general/item/person"
      />
      <AText color="accent_color_6" breed="R" size="2xs">
        {totalSeatedPlayers}
      </AText>
    </Box>
  );
};
