import { Box } from '@alf/uikit';
import { usePrepareJackpotsCategories } from '../../../../hooks/usePrepareJackpotsCategories';
import { JackpotCarousel } from '../../../JackpotCarousel';

export const JackpotCarouselSection = ({
  preparedJackpots = [],
  rotationSpeed,
  config
}) => {
  const { casinoType } = config;

  const preparedJackpotsCategories = usePrepareJackpotsCategories();

  if (preparedJackpots.length < 2 || preparedJackpotsCategories.length < 2) {
    return null;
  }

  return (
    <Box direction="column" data-role="jackpots-widget">
      <JackpotCarousel
        preparedJackpotsCategories={preparedJackpotsCategories}
        rotationSpeed={rotationSpeed}
        casinoType={casinoType}
      />
    </Box>
  );
};
