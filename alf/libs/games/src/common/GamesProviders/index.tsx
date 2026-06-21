import React from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { useGetLobbyPageUrl, useGetProviderTagsConfig } from '../../hooks';
import { useGetProvidersTotalGames, useProvidersData } from '../../store';
import ProviderImage from '../ProviderImage';
import ProviderTag from '../ProviderTag';
import ProviderTotalGamesTag from '../ProviderTotalGamesTag';
import { IGamesProvidersProps } from './types';

import styles from './index.module.css';

const GamesProviders: React.FC<IGamesProvidersProps> = ({
  providersIds,
  selectedProvider,
  casinoType,
  onToggle,
  showProvidersTags,
  title,
  feedName,
  titleColor = 'txt_color_3'
}) => {
  const { t } = useI18n();
  const { shouldDisplayCategoriesCounter } = useOtherSettings();

  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const { push } = useHistory();
  const providersData = useProvidersData();
  const providersTotalGamesStore = useGetProvidersTotalGames(feedName);

  const onProviderClick = (provider: string) => {
    logAction(LOG_ACTIONS.CASINO_PROVIDERS, {
      ProviderName: provider
    });
    onToggle();
    push(`${lobbyPageUrl}/${provider}/all`);
  };

  const tagsConfig = useGetProviderTagsConfig();

  return (
    <Box
      className={styles.gameProvidersSectionContainerWrapper}
      data-role="games-providers-section-container-wrapper"
    >
      <Box
        className={styles.gameProvidersSectionContainer}
        data-role="games-providers-section-container"
      >
        {title && (
          <Box
            className={clsx([
              styles.providersWrapper,
              styles.sectionTitleWrapper
            ])}
          >
            <AText
              color={titleColor}
              breed="BU"
              size="l"
              className={styles.providersSectionTitle}
              data-role="games-providers-section-title"
            >
              {t(title)}
            </AText>
          </Box>
        )}
        <ul
          className={clsx([styles.providersWrapper])}
          data-role="providers-wrapper"
        >
          {providersIds.map((providerId) => {
            const { providerLogo, providerColoredLogo, providerName, id, tag } =
              providersData[providerId];
            const providerTotalGames = providersTotalGamesStore?.[providerId];

            return (
              <li
                className={clsx([
                  styles.providerContainerListItem,
                  selectedProvider === id && styles.selectedProvider
                ])}
                onClick={() => onProviderClick(id)}
                key={`${providerName}-${id}`}
                role="presentation"
                data-role={`${selectedProvider === id ? 'selected_' : ''}provider-container-list-item_${id}`}
              >
                {showProvidersTags && (
                  <ProviderTag tag={tag} tagsConfig={tagsConfig} />
                )}
                {shouldDisplayCategoriesCounter &&
                  typeof providerTotalGames === 'number' && (
                    <ProviderTotalGamesTag totalGames={providerTotalGames} />
                  )}
                <ProviderImage
                  providerName={providerName}
                  providerLogo={providerLogo}
                  providerColoredLogo={providerColoredLogo}
                  classNames={{ providerLogoClassName: styles.providerImage }}
                />
              </li>
            );
          })}
        </ul>
      </Box>
    </Box>
  );
};

export default GamesProviders;
