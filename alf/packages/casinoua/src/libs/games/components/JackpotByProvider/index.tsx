import { useContext } from 'react';
import { isEmpty } from 'lodash-es';
import { SiteSettingsContext } from '@namespace/cms';
import { getProviderJackpotIdentifier, useGetFeedName } from '@namespace/games';
import { useJackpot } from '@namespace/games/src/store/selectors';
import { CasinoTypeUnion } from '@namespace/games/src/types';
import { JACKPOT_IDENTIFIERS } from './constants';
import { JackpotAmusnet } from './JackpotAmusnet';

const JACKPOT_IDENTIFIER_TO_COMPONENT = {
  [JACKPOT_IDENTIFIERS.EGT]: JackpotAmusnet
} as const;

type JackpotByProviderProps = {
  providerId: string;
  jackpotAction?: string;
  jackpotCode?: string;
  casinoType: CasinoTypeUnion;
  isProviderPage?: boolean;
};

export const JackpotByProvider = ({
  providerId: providedServiceId,
  jackpotAction,
  jackpotCode,
  casinoType,
  isProviderPage
}: JackpotByProviderProps) => {
  const [settings]: [{ siteConfig: { defaultJackpotCurrency: string } }] =
    useContext(SiteSettingsContext);
  const feedName = useGetFeedName(casinoType);
  const { siteConfig } = settings;
  const { defaultJackpotCurrency } = siteConfig || {};
  const jackpotIdentifier = getProviderJackpotIdentifier(
    providedServiceId,
    jackpotCode
  ) as unknown as keyof typeof JACKPOT_IDENTIFIER_TO_COMPONENT;
  const jackpot = useJackpot(String(jackpotIdentifier));

  const JackpotComponent = JACKPOT_IDENTIFIER_TO_COMPONENT[jackpotIdentifier];

  if (isEmpty(jackpot) || !JackpotComponent) {
    return null;
  }

  return (
    <JackpotComponent
      jackpot={jackpot}
      jackpotIdentifier={jackpotIdentifier}
      jackpotAction={jackpotAction}
      providedServiceId={providedServiceId}
      currency={defaultJackpotCurrency}
      casinoType={casinoType}
      feedName={feedName}
      isProviderPage={isProviderPage}
    />
  );
};
