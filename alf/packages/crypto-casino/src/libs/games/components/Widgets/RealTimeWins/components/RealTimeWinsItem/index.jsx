import { forwardRef, useCallback } from 'react';
import { isEmpty } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { REAL_MODE, useGetLobbyPageUrl } from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { useFiatExchange } from '@namespace/user';
import { useBettingCurrency } from '@namespace/user/src/store';
import { GameImage } from '../../../../GameItem/GameImage';
import { abbreviateAmount } from '../../utils/abbreviateAmount';

import styles from './index.module.css';

export const RealTimeWinsItem = forwardRef(
  (
    {
      userId,
      amount,
      currency,
      game,
      casinoType,
      getGameURL,
      rotationInterval,
      style
    },
    ref
  ) => {
    const { c } = useI18n();
    const { push } = useHistory();
    const lobbyPageUrl = useGetLobbyPageUrl(casinoType);

    const { convertToFiat } = useFiatExchange();
    const bettingCurrency = useBettingCurrency('USD');

    const { gameName = '', providerId = '', gameId = '' } = game || {};

    const onGameClick = useCallback(() => {
      if (isEmpty(game)) {
        return;
      }

      const gameUrl = getGameURL({
        gameCode: gameId,
        gameProvider: providerId,
        playMode: REAL_MODE,
        serviceURL: lobbyPageUrl,
        type: 'launch'
      });

      push(gameUrl);
    }, [gameId, getGameURL, lobbyPageUrl, providerId, push]);

    const fiatAmount = convertToFiat(amount, currency);
    const currencySymbol = c.formatCurrencySymbol(bettingCurrency);

    return (
      <Box
        ref={ref}
        className={styles.wrapper}
        onClick={onGameClick}
        style={{
          ...style,
          transition: `transform ${rotationInterval}ms linear`
        }}
      >
        <Box className={styles.absolute}>
          <Box className={styles.container}>
            <GameImage
              game={game}
              isWideGame={false}
              hideNameOnPlaceholder={true}
              className={styles.gameImage}
            />
            <Box
              direction="column"
              gap="xxs"
              padding="0 xs"
              justify="center"
              className={styles.content}
            >
              <AText className={styles.gameName} breed="R" size="xs">
                {gameName}
              </AText>
              <AText breed="B" size="2xs" color="txt_color_3">
                {userId}
              </AText>
              <AText className={styles.gameName} color="line_color_4" size="xs">
                {currencySymbol}
                {abbreviateAmount(fiatAmount)}
              </AText>
            </Box>
          </Box>
        </Box>
      </Box>
    );
  }
);
