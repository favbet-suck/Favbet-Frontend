import { Box, Overlay } from '@alf/uikit';
import { Loader } from '@namespace/common';
import { GameInfo } from './GameInfo';

export const GamePreview = ({ game, casinoType, config }) => {
  if (game) {
    return (
      <Box direction="column" data-role="game-preview">
        <GameInfo game={game} casinoType={casinoType} config={config} />
      </Box>
    );
  }

  return (
    <Overlay>
      <Loader />
    </Overlay>
  );
};
