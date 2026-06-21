import { AText, Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import ProviderImage from '../../../ProviderImage';
import { ProviderItem as ProviderItemDesktop } from '../ProviderItem';

import styles from './index.module.css';

type ProviderFavoritesItemProps = {
  id: string;
  providerName: string;
  providerLogo: string;
  providerColoredLogo: string;
  tag?: string;
  providersTotalGames?: number;
  selectedProvider: string;
  showProvidersTags: boolean;
  showGamesCountersForCategoriesAndProviders: boolean;
  tagsConfig: Record<string, { tagBackground?: string }>;
  onProviderClick: (providerId: string) => void;
};

export const ProviderFavoritesItem: React.FC<ProviderFavoritesItemProps> = ({
  id,
  providerName,
  providerLogo,
  providerColoredLogo,
  tag,
  providersTotalGames,
  selectedProvider,
  showProvidersTags,
  showGamesCountersForCategoriesAndProviders,
  tagsConfig,
  onProviderClick
}) => {
  const { isMobile } = useDeviceStore();

  if (isMobile) {
    return (
      <Box
        onClick={() => onProviderClick(id)}
        key={`${providerName}-${id}`}
        role="presentation"
        direction="column"
        gap="s"
      >
        <Box
          justify="center"
          align="center"
          className={styles.providerContainer}
        >
          <ProviderImage
            label={providerName}
            providerLogo={providerColoredLogo} // specifically uses providerColoredLogo for the mobile version
            providerColoredLogo={providerColoredLogo}
            classNames={{ providerLogoClassName: styles.providerImage }}
          />
        </Box>
        <AText
          className={styles.providerName}
          breed="R"
          size="2xs"
          color="sm_txt_color_2"
          align="center"
        >
          {providerName}
        </AText>
      </Box>
    );
  }

  return (
    <ProviderItemDesktop
      key={id}
      id={id}
      providerLogo={providerLogo}
      providerColoredLogo={providerColoredLogo}
      providerName={providerName}
      tag={tag}
      providersTotalGames={providersTotalGames}
      selectedProvider={selectedProvider}
      showProvidersTags={showProvidersTags}
      showGamesCountersForCategoriesAndProviders={
        showGamesCountersForCategoriesAndProviders
      }
      tagsConfig={tagsConfig}
      onProviderClick={onProviderClick}
    />
  );
};
