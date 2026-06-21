import { Box, Overlay } from '@alf/uikit';
import { Loader } from '@namespace/common';
import PromoLinks from '../../../../common/Filters/PromoLinks';
import type { CasinoTypeUnion, INormalizedGame } from '../../../../types';
import GameInfo from './GameInfo';

import styles from './index.module.css';

type Props = {
  config: Record<string, unknown>;
  game: INormalizedGame;
  casinoType: CasinoTypeUnion;
  gameImage?: string;
  gamePageGameImage?: string;
};

const GamePreview = ({
  config,
  game,
  casinoType,
  gameImage,
  gamePageGameImage
}: Props) => {
  if (game) {
    return (
      <Box
        direction="column"
        className={styles.gamePreview}
        data-role="game-preview"
      >
        <PromoLinks config={config} />
        <GameInfo
          game={game}
          gameImage={gameImage}
          gamePageGameImage={gamePageGameImage}
          casinoType={casinoType}
        />
      </Box>
    );
  }

  return (
    <Overlay classNames={{ wrapperClass: styles.loader }}>
      <Loader />
    </Overlay>
  );
};

export default GamePreview;
