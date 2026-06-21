import { AText, Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n, useLocation } from '@namespace/i18n';
import {
  PROMOTION_ITEM_TYPES,
  TournamentTakePartButton
} from '@namespace/promotions';
import DateTime from '../../../common/DateTime';
import Tags from '../components/Tags';

import styles from './index.module.css';

export const TournamentSkinnyCard = ({
  promo = {},
  isYouAreInTagShown,
  setIsImageLoadError,
  isImageLoadError,
  defaultTournamentImage,
  promoImage,
  promoTags,
  tournamentCurrency,
  formattedTournamentPrize,
  cardContentSettings,
  handleClickPromo
}) => {
  const { t, c } = useI18n();
  const {
    promoId,
    titleTranslationKey,
    tournamentId,
    type,
    tags,
    showTimerInsteadPeriod,
    periodStart,
    periodEnd,
    showFrom
  } = promo;

  const { isTakePartButtonShown } = cardContentSettings;
  const { isMobile, isDesktop } = useDeviceStore();
  const { pathname } = useLocation();

  return (
    <Box
      className={styles.promotionsItemContainer}
      onClick={handleClickPromo}
      direction="column"
      justify="start"
      align="center"
    >
      <Box className={styles.promotionsItemWrapper} justify="center">
        <img
          src={
            (isImageLoadError ? defaultTournamentImage : promoImage) ||
            defaultTournamentImage
          }
          className={styles.promoImage}
          onError={() => setIsImageLoadError(true)}
          alt="promoImage"
          data-role="promotions-item-image"
        />

        <Tags
          tags={[...tags, ...(isYouAreInTagShown ? ['youAreIn'] : [])]}
          promoTagsConfig={promoTags}
          showFrom={showFrom}
        />
      </Box>

      <Box
        direction="column"
        justify="between"
        align="center"
        className={styles.contentContainer}
      >
        <Box direction="column" justify="center" align="center" gap="s">
          <AText breed="BU" size="l" color="txt_color_1" overflow="ellipsis">
            {t(`${titleTranslationKey}`, promoId)}
          </AText>
          {formattedTournamentPrize && (
            <>
              <AText
                breed="RU"
                size="s"
                color="txt_color_1"
                overflow="ellipsis"
              >
                {t('web.tournaments.prize.label')}
              </AText>
              <Box gap="s">
                <AText breed="BU" size="3xl" color="txt_color_1">
                  {c.formatCurrencySymbol(tournamentCurrency)}
                </AText>
                <AText breed="BU" size="3xl" color="txt_color_1">
                  {formattedTournamentPrize}
                </AText>
              </Box>
            </>
          )}
        </Box>

        <DateTime
          showTimerInsteadPeriod={showTimerInsteadPeriod}
          periodStart={periodStart}
          periodEnd={periodEnd}
          isColumnDirection={true}
          dateTextColor="po_txt_color_2"
          dateLabelTextColor="po_txt_color_1"
          titleTextColor="txt_color_1"
          dateTextSize={isDesktop ? '2xl' : 'xl'}
          activePromoType={PROMOTION_ITEM_TYPES[type]}
          isMobile={isMobile}
        />
        {isTakePartButtonShown && (
          <Box className={styles.buttonWrapper}>
            <TournamentTakePartButton
              loginRedirectTo={pathname}
              tournamentId={tournamentId}
              size="l"
              actionType="color1"
              intent="primary"
            />
          </Box>
        )}
      </Box>
    </Box>
  );
};
