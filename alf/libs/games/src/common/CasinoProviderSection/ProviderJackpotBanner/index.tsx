import { useOtherSettings } from '@namespace/cms';
import { CasinoProviderJackpot } from '../../../components/CasinoProviderJackpot';
import { useJackpotLevels } from '../../../store';

type ProviderJackpotBannerProps = {
  jackpotCategoryId: string;
  jackpotLogo: string;
  jackpotIdentifiersWithBanner?: string[];
};

export const ProviderJackpotBanner = ({
  jackpotCategoryId,
  jackpotLogo,
  jackpotIdentifiersWithBanner = []
}: ProviderJackpotBannerProps) => {
  const { jackpotsWidgetConfig } = useOtherSettings();
  const { jackpotFeedCategoryNameToJackpotIdentifier } =
    jackpotsWidgetConfig ?? {};

  const jackpotIdentifier =
    jackpotFeedCategoryNameToJackpotIdentifier?.[jackpotCategoryId];
  const isJackpotWithBannerOnPage =
    jackpotIdentifiersWithBanner.includes(jackpotIdentifier);
  const jackpotLevelsData = useJackpotLevels(jackpotIdentifier);

  if (!jackpotLevelsData?.length || !isJackpotWithBannerOnPage) {
    return null;
  }

  return (
    <CasinoProviderJackpot
      jackpotLogo={jackpotLogo}
      jackpotLevelsData={jackpotLevelsData}
      jackpotIdentifier={jackpotIdentifier}
    />
  );
};
