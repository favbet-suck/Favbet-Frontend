import { forwardRef, useCallback, useRef } from 'react';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { Box } from '@alf/uikit';
import {
  useGetGameLiveDataByLaunchId,
  useGetPragmaticData
} from '@namespace/games';
import { LocalizedLink } from '@namespace/i18n';
import { PragmaticLiveInfo } from '../PragmaticLiveInfo';
import { GameImage } from './GameImage';
import { GameTags } from './GameTags';
import { LiveRtpInfo } from './LiveRtpInfo';

import styles from './index.module.css';

export const GameItem = forwardRef(
  (
    {
      game,
      className,
      classNames = {},
      isNonInteractive = false,
      style = {},
      liveRtpInfo,
      onGameClick,
      link,
      showTags,
      gameTags,
      hideNameOnPlaceholder
    },
    ref
  ) => {
    const refer = useRef(null);
    const { isPragmaticEnabled } = useGetPragmaticData();

    const gameLiveData = useGetGameLiveDataByLaunchId(game?.launchGameId);

    const isShowPragmaticData = !isEmpty(gameLiveData) && isPragmaticEnabled;

    const { wrapperClassName = '' } = classNames;

    const onClick = useCallback(
      (e) => {
        if (isNonInteractive) {
          return;
        }
        if (!e.metaKey) {
          onGameClick?.({ gameId: game?.gameId, providerId: game?.providerId });
        }
      },
      [isNonInteractive, onGameClick, game?.gameId, game?.providerId]
    );

    const setRef = (element) => {
      if (typeof ref === 'function') {
        ref(element);
      } else if (ref) {
        // eslint-disable-next-line no-param-reassign
        ref.current = element;
      }
      refer.current = element;
    };

    const Component = isNonInteractive ? Box : LocalizedLink;

    return (
      <Component
        to={isNonInteractive ? undefined : link}
        className={clsx([className, styles.gameItem])}
        style={style}
        ref={setRef}
        onClick={onClick}
      >
        <Box className={clsx([styles.wrapper, wrapperClassName])}>
          <GameImage
            game={game}
            hideNameOnPlaceholder={hideNameOnPlaceholder}
          />
          {showTags && !liveRtpInfo && (
            <GameTags game={game} gameTags={gameTags} />
          )}
          {liveRtpInfo && <LiveRtpInfo liveRtpInfo={liveRtpInfo} />}
        </Box>
        {isShowPragmaticData && (
          <PragmaticLiveInfo pragmaticLiveData={gameLiveData} />
        )}
      </Component>
    );
  }
);
