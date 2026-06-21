import { forwardRef, useMemo } from 'react';
import { GameItem } from '../GameItem';

// used outside of casino - tournament page games block / virtual popular games.
// doesn't depend on casino settings

export const GameWrapperExternal = forwardRef(
  ({ game, className, index, getGameUrl = () => {}, ...rest }, ref) => {
    const link = useMemo(
      () => getGameUrl(game, { isPlayModeInSearch: false }),
      [game, getGameUrl]
    );

    return (
      <GameItem
        ref={ref}
        className={className}
        game={game}
        index={`regular-${index + 1}`}
        {...(link ? { link } : {})}
        {...rest}
      />
    );
  }
);
