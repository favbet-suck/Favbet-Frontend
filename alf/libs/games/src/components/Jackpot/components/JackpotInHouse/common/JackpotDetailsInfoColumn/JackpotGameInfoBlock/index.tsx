import { AText, Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { Icon } from '@namespace/icons2';

import styles from '../index.module.css';

export const JackpotGameInfoBlock = ({
  onLaunchGame,
  isShowInHouseJackpotGamesNameAsLink,
  winnerProviderName,
  winnerGameName
}: {
  onLaunchGame: () => void;
  isShowInHouseJackpotGamesNameAsLink: boolean;
  winnerProviderName?: string;
  winnerGameName?: string;
}) => {
  const { isDesktop } = useDeviceStore();

  return (
    <>
      {winnerProviderName &&
        winnerGameName &&
        (isShowInHouseJackpotGamesNameAsLink && isDesktop ? (
          <Box data-role="jackpot-game-info-block">
            <Box
              gap="xxs"
              align="center"
              onClick={onLaunchGame}
              className={styles.gameLink}
              data-role="jackpot-game-link"
            >
              <AText
                size="m"
                breed="B"
                color="txt_link"
                data-role="jackpot-game-winner-provider"
              >
                {winnerProviderName}
                <span>:</span>
              </AText>
              <AText
                size="m"
                breed="B"
                color="txt_link"
                data-role="jackpot-game-winner-game"
              >
                {winnerGameName}
              </AText>
              <Icon
                color="txt_link"
                size="xs"
                name="icons/general/nav/go-to"
                data-role="jackpot-game-nav-go-to"
              />
            </Box>
          </Box>
        ) : (
          <AText
            size="m"
            breed="R"
            color="txt_color_4"
            data-role="jackpot-game-winner-no-link"
          >
            {winnerProviderName}
            <span>: </span>
            {winnerGameName}
          </AText>
        ))}
    </>
  );
};
