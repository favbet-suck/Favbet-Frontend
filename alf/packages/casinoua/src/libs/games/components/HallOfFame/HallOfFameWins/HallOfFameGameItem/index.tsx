import { INormalizedGame } from '@namespace/games/src/types'; // TODO: remove direct import after games migrated to TS completely and games.d.ts is deleted
import { GameItem } from '../../../GameItem';

type HallOfFameGameItemProps = {
  game: INormalizedGame | undefined;
  isPlaceholderNameVisible?: boolean;
  className?: string;
  link: string;
  onGameClick: () => void;
};

export const HallOfFameGameItem = ({
  game,
  isPlaceholderNameVisible,
  className,
  link,
  onGameClick
}: HallOfFameGameItemProps) => {
  return (
    <GameItem
      // @ts-expect-error - need to rewrite GameItem to ts
      game={game || {}}
      isWideGame={false}
      showTags={false}
      link={link}
      isLaunchOnTap={true}
      className={className}
      onGameClick={onGameClick}
      isRenderDefaultImgTag={true}
      isImageDraggable={false}
      isPlaceholderNameVisible={isPlaceholderNameVisible}
      isNonInteractive={game?.enabled === false}
    />
  );
};
