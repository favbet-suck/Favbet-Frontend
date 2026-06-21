import { GameInsideWidget } from '../../../../../common/Widgets/components/GameInsideWidget';
import { CasinoTypeUnion, INormalizedGame } from '../../../../../types';
import { useLogJackpotGameClick } from './useLogJackpotGameClick';

type JackpotGameProps = {
  game: INormalizedGame;
  casinoType: CasinoTypeUnion;
  index: number;
  categoryName: string;
};

export const JackpotGame = ({
  game,
  casinoType,
  index,
  categoryName
}: JackpotGameProps) => {
  const logJackpotGame = useLogJackpotGameClick({
    game,
    casinoType,
    categoryName
  });

  return (
    <GameInsideWidget
      game={game}
      casinoType={casinoType}
      onClick={logJackpotGame}
      index={index}
    />
  );
};
