import { useEffect, useState } from 'react';
import { Box } from '@alf/uikit';
import { useAllJackpotsIds } from '../../../../../jackpotsStore';
import { JackpotItemInGame } from './JackpotItemInGame';

import styles from './index.module.css';

export const JackpotInGame = () => {
  const ids = useAllJackpotsIds();

  const [openedJackpotType, setOpenedJackpotType] = useState<string | null>();
  const idsDep = ids.join('');

  useEffect(() => {
    if (ids.length && !openedJackpotType) {
      setOpenedJackpotType(ids[0]);
    }
  }, [idsDep]);

  const handleItemToggle = (isOpen: boolean, jackpotType: string) =>
    setOpenedJackpotType(isOpen ? jackpotType : null);

  return (
    <Box
      className={styles.wrapper}
      direction="column"
      data-role="jackpot-in-game-section"
    >
      {ids.map((jackpotType) => (
        <JackpotItemInGame
          jackpotType={jackpotType}
          key={jackpotType}
          isDetailsOpen={jackpotType === openedJackpotType}
          onToggle={(isOpen: boolean) => handleItemToggle(isOpen, jackpotType)}
        />
      ))}
    </Box>
  );
};
