import { memo, useCallback, useMemo, useState } from 'react';
import { isEmpty } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import {
  getLocalStorageValue,
  LOCAL_STORAGE_KEYS,
  setLocalStorageValue
} from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useIsLoggedIn } from '@namespace/user/src/store';
import GameLauncher from '../../common/GameLauncher';
import type { CasinoTypeUnion, INormalizedGame } from '../../types';
import Preview from './Preview';

import styles from './index.module.css';

// TODO: move to some util
const getRandomInteger = (min = 0, max = Number.MAX_SAFE_INTEGER) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

type InstantGameConfig = {
  games?: INormalizedGame[];
  providersWithGameScrollingEnabled?: string[];
  casinoType?: CasinoTypeUnion;
};

type InstantGameProps = {
  config?: InstantGameConfig;
};

const InstantGame = ({ config = {} }: InstantGameProps) => {
  const { t } = useI18n();
  const {
    games = [],
    providersWithGameScrollingEnabled = [],
    casinoType
  } = config;
  const game = useMemo<INormalizedGame>(() => {
    const randomIndex = getRandomInteger(0, games.length - 1);
    if (games.length) {
      return games[randomIndex];
    }
    return {} as INormalizedGame;
  }, [games.length]);
  const { launchGameId, gameCode = '', provider } = game;
  const isInstantGameClosed = getLocalStorageValue(
    LOCAL_STORAGE_KEYS.IS_INSTANT_GAME_CLOSED
  );
  const isScrollingEnabled = useMemo(() => {
    return providersWithGameScrollingEnabled.includes(game.provider)
      ? 'yes'
      : 'no';
  }, [game]);
  const [isOpen, setIsOpen] = useState(!isInstantGameClosed);
  const isLoggedIn = useIsLoggedIn();

  const handleToggleOpen = useCallback(() => {
    setIsOpen(!isOpen);
    setLocalStorageValue(LOCAL_STORAGE_KEYS.IS_INSTANT_GAME_CLOSED, isOpen);
  }, [isOpen, setIsOpen]);

  return (
    isLoggedIn &&
    !isEmpty(game) && (
      <div className={styles.wrapper}>
        <Box
          padding="s"
          onClick={handleToggleOpen}
          className={styles.trigger}
          justify="between"
          align="center"
        >
          <AText size="m" breed="BU" color="txt_color_1">
            {t(`instantGame.open`)}
          </AText>
          <Icon
            name={`icons/general/nav/${isOpen ? 'collapse' : 'expand'}`}
            size="m"
            color="txt_color_6"
          />
        </Box>
        {isOpen && (
          <div
            className={styles.container}
            onClick={() => logAction(LOG_ACTIONS.DEPOSIT_CLICK_OFFICE)}
          >
            <Preview gameCode={gameCode} provider={provider} />
            <GameLauncher
              gameId={launchGameId}
              provider={provider}
              playMode="real"
              isWithRedirect={false}
              isFullScreenAllowed={false}
              className={styles.game}
              scrolling={isScrollingEnabled}
              casinoType={casinoType}
            />
          </div>
        )}
      </div>
    )
  );
};

export default memo(InstantGame);
