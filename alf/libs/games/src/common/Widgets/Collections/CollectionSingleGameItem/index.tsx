import { FC } from 'react';
import { CasinoTypeUnion, INormalizedGame } from '../../../../types';
import { GameInsideWidget } from '../../components/GameInsideWidget';
import { useLogCollectionGameClick } from './useLogCollectionGameClick';

interface CollectionSingleGameItemProps {
  game: INormalizedGame;
  casinoType: CasinoTypeUnion;
  index: number;
  collectionName: string;
}

export const CollectionSingleGameItem: FC<CollectionSingleGameItemProps> = ({
  game,
  casinoType,
  index,
  collectionName
}) => {
  const logCollectionGame = useLogCollectionGameClick({
    game,
    casinoType,
    collectionName
  });

  return (
    <GameInsideWidget
      game={game}
      casinoType={casinoType}
      onClick={logCollectionGame}
      index={index}
    />
  );
};
