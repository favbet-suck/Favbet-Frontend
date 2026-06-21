import { useContext } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { SiteSettingsContext, useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import {
  JACKPOT_CATEGORY_PAGINATION_DEFAULT,
  useGetLobbyPageUrl
} from '@namespace/games';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { JackpotCardProviderLevels } from './JackpotCardProviderLevels';

import styles from './index.module.css';

export const SingleJackpotCard = ({ jackpotCategory, casinoType }) => {
  const {
    id: jackpotCategoryId,
    logo,
    title,
    jackpotIdentifier
  } = jackpotCategory;
  const [settings] = useContext(SiteSettingsContext);
  const { siteConfig } = settings;
  const { defaultJackpotCurrency } = siteConfig || {};
  const { t } = useI18n();
  const { jackpotsWidgetConfig } = useOtherSettings();
  const { jackpotCategoryPagination = JACKPOT_CATEGORY_PAGINATION_DEFAULT } =
    jackpotsWidgetConfig ?? {};
  const { isDesktop } = useDeviceStore();

  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const jackpotCategoryLink = `${lobbyPageUrl}/${jackpotCategoryPagination}/${jackpotCategoryId}`;

  return (
    <Box
      className={styles.jpCard}
      data-role="jackpot-widget-card"
      align="center"
      justify="center"
    >
      <Box
        className={styles.jpCardContent}
        data-role="jackpot-widget-card-content"
        direction="column"
        align="center"
        justify="between"
      >
        <Box direction="column">
          <Box
            className={styles.jpCardLogoTitleWrapper}
            gap="s"
            direction="column"
            align="center"
            data-role="jackpot-widget-card-logo-title-wrapper"
          >
            <Box
              className={styles.jpCardLogoSection}
              align="center"
              justify="center"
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
              justify="center"
              align="center"
              data-role="jackpot-widget-card-title-wrapper"
            >
              <AText
                breed="BU"
                size="l"
                color="txt_color_1"
                align="center"
                className={styles.jpCardJackpotNameText}
                data-role="jackpot-widget-card-title"
              >
                {t(title)}
              </AText>
            </Box>
          </Box>
          <Box
            padding="m 0 0 0"
            className={styles.jpCardProviderLevelsWrapper}
            justify="center"
          >
            <JackpotCardProviderLevels
              jackpotIdentifier={jackpotIdentifier}
              currency={defaultJackpotCurrency}
            />
          </Box>
        </Box>
        <Box className={styles.buttonWrapper}>
          <Button
            component={LocalizedLink}
            to={jackpotCategoryLink}
            actionType="color4"
            fullWidth={true}
            intent="primary"
            size={isDesktop ? 'm' : 's'}
          >
            {t('web.games.widget.jackpot.view.all')}
          </Button>
        </Box>
      </Box>
    </Box>
  );
};
