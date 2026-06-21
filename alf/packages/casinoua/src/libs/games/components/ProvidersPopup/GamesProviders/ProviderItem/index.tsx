import clsx from 'clsx';
import { Box } from '@alf/uikit';
import ProviderImage from '../../../ProviderImage';
import ProviderTag from '../../../ProviderTag';
import ProviderTotalGamesTag from '../../../ProviderTotalGamesTag';

import styles from './index.module.css';

type ProviderItemProps = {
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

export const ProviderItem: React.FC<ProviderItemProps> = ({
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
  return (
    <Box
      onClick={() => onProviderClick(id)}
      key={`${providerName}-${id}`}
      role="presentation"
    >
      <Box
        justify="center"
        align="center"
        className={clsx([
          styles.providerContainer,
          selectedProvider === id && styles.selectedProvider
        ])}
      >
        {showProvidersTags && (
          <ProviderTag tag={tag || ''} tagsConfig={tagsConfig} />
        )}
        {providersTotalGames &&
          providersTotalGames > 0 &&
          showGamesCountersForCategoriesAndProviders && (
            <ProviderTotalGamesTag totalGames={providersTotalGames} />
          )}
        <ProviderImage
          label={providerName}
          providerLogo={providerLogo}
          providerColoredLogo={providerColoredLogo}
          classNames={{
            providerLogoClassName: styles.providerImage
          }}
        />
      </Box>
    </Box>
  );
};
