import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { LocalizedNavLink, useI18n } from '@namespace/i18n';
import { useColorScheme } from '@namespace/themes';
import { AmountChip } from '../../../../../common/Widgets/components/AmountChip';
import { JACKPOT_CATEGORY_PAGINATION_DEFAULT } from '../../../../../constants';
import { useGetLobbyPageUrl } from '../../../../../hooks';
import { CasinoTypeUnion, INormalizedGame } from '../../../../../types';
import { JackpotGame } from './JackpotGame';
import { JackpotTotalSection } from './JackpotTotalSection';

import styles from './index.module.css';

export const SingleJackpotCard = ({
  jackpotCategory,
  casinoType
}: {
  jackpotCategory: {
    id: string;
    jackpotTotalData?: { currentWin?: string | number; currency?: string };
    categoryGames: Array<INormalizedGame>;
    total: number | string;
    logo: string;
    title: string;
    jackpotIdentifier: string;
  };
  casinoType: CasinoTypeUnion;
}) => {
  const {
    id: jackpotCategoryId,
    jackpotTotalData,
    categoryGames,
    total,
    logo,
    title,
    jackpotIdentifier
  } = jackpotCategory;
  const { currentWin = '0', currency = '' } = jackpotTotalData ?? {};
  const { isDarkModeEnabled } = useColorScheme();
  const { t } = useI18n();
  const {
    jackpotsWidgetConfig
  }: { jackpotsWidgetConfig?: { jackpotCategoryPagination?: string } } =
    useOtherSettings() || {};
  const { jackpotCategoryPagination = JACKPOT_CATEGORY_PAGINATION_DEFAULT } =
    jackpotsWidgetConfig ?? {};

  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const jackpotCategoryLink = `${lobbyPageUrl}/${jackpotCategoryPagination}/${jackpotCategoryId}`;

  return (
    <LocalizedNavLink
      className={styles.singleJackpotWidgetCard}
      to={jackpotCategoryLink}
      data-role="jackpot-widget-card"
    >
      <Box
        className={clsx([
          styles.singleJackpotWidgetCardBackground,
          isDarkModeEnabled && styles.singleJackpotWidgetCardBackgroundDark
        ])}
        data-role="jackpot-widget-card-background"
      />
      <Box
        className={styles.singleJackpotWidgetCardContent}
        data-role="jackpot-widget-card-content"
      >
        <Box
          className={styles.singleJackpotWidgetCardLogoTitleWrapper}
          data-role="jackpot-widget-card-logo-title-wrapper"
        >
          <Box
            className={styles.singleJackpotWidgetCardLogoSection}
            data-role="jackpot-widget-card-logo-section"
          >
            <img
              className={styles.image}
              draggable="false"
              src={logo}
              alt={jackpotCategoryId}
              width="100%"
              height="100%"
              data-role="jackpot-widget-card-logo-img"
            />
          </Box>
          <Box
            className={styles.singleJackpotWidgetCardJackpotNameSection}
            data-role="jackpot-widget-card-title-wrapper"
          >
            <AText
              breed="B"
              className={styles.singleJackpotWidgetCardJackpotNameText}
              data-role="jackpot-widget-card-title"
            >
              {t(title)}
            </AText>
            <AmountChip amount={Number(total)} />
          </Box>
        </Box>
        <JackpotTotalSection
          jackpotIdentifier={jackpotIdentifier}
          currentWin={currentWin}
          currency={currency}
        />
        <Box
          className={clsx([
            styles.gamesWrapper,
            categoryGames.length === 1 && styles.gamesWrapperOneGame
          ])}
          data-role="jackpot-widget-card-games-list"
        >
          {categoryGames.map((game, index: number) => {
            return (
              <JackpotGame
                key={game.gameId}
                game={game}
                categoryName={jackpotCategoryId}
                casinoType={casinoType}
                index={index}
              />
            );
          })}
        </Box>
      </Box>
    </LocalizedNavLink>
  );
};
