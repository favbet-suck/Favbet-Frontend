import { useJackpotLevels } from '@namespace/games';
import { AmusnetCardsJpProviderLevels } from './AmusnetCards';
import { AmusnetEQJpProviderLevels } from './AmusnetEQ';
import { EgtCloverChangeJpProviderLevels } from './EgtCloverChange';
import { EndorphinaRtpJpProviderLevels } from './EndorphinaRtp';
import { PatePlayRegalJpProviderLevels } from './PatePlayRegal';
import { PlaysonPowerChanceJpProviderLevels } from './PlaysonPowerChance';
import { PragmaticJackpotPlayJpProviderLevels } from './PragmaticJackpotPlay';

const JACKPOT_IDENTIFIERS_TO_PROVIDER_LEVELS = {
  27: AmusnetCardsJpProviderLevels,
  '10219_Clover Chance': EgtCloverChangeJpProviderLevels,
  '27_EQ': AmusnetEQJpProviderLevels,
  48: EndorphinaRtpJpProviderLevels,
  147: PragmaticJackpotPlayJpProviderLevels,
  121: PlaysonPowerChanceJpProviderLevels,
  10231: PatePlayRegalJpProviderLevels
};

export const JackpotCardProviderLevels = ({ jackpotIdentifier, currency }) => {
  const JpProviderLevelsComponent =
    JACKPOT_IDENTIFIERS_TO_PROVIDER_LEVELS[jackpotIdentifier];

  const jackpotLevels = useJackpotLevels(jackpotIdentifier);

  return JpProviderLevelsComponent ? (
    <JpProviderLevelsComponent
      jackpotLevels={jackpotLevels}
      jackpotIdentifier={jackpotIdentifier}
      currency={currency}
    />
  ) : null;
};
