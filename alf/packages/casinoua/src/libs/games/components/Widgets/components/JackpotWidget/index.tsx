import { isEmpty } from 'lodash-es';
import { useComponentConfig } from '@namespace/cms';
import { JackpotByProvider } from '../../../JackpotByProvider';

type JackpotWidgetProps = {
  jackpot: number;
};

export const JackpotWidget = ({
  jackpot: jackpotIndex
}: JackpotWidgetProps) => {
  const config = useComponentConfig();
  const { jackpots = [], casinoType } = config;
  const jackpotConfig = jackpots[jackpotIndex];

  if (isEmpty(jackpotConfig)) {
    return null;
  }

  const { providerId, jackpotAction, jackpotCode } = jackpotConfig;

  return (
    <JackpotByProvider
      providerId={providerId}
      jackpotAction={jackpotAction}
      jackpotCode={jackpotCode}
      casinoType={casinoType}
    />
  );
};
