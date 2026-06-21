import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { OPTIMOVE_EVENTS } from '@namespace/analytics';
import { useI18n, useLocation } from '@namespace/i18n';
import {
  getPromoImage,
  PROMOTION_ITEM_TYPES,
  TournamentTakePartButton
} from '@namespace/promotions';
import DateTime from '../components/DateTime';
import Tags from '../components/Tags';
import { useGetCardContentSettings } from '../utils/useGetCardContentSettings';
import { useGetPromoImageByTheme } from '../utils/useGetPromoImageByTheme';
import { useLogPromoOptimove } from '../utils/useLogPromoOptimove';
import { TournamentItemInfoSkeleton } from './TournamentItemInfoSkeleton';

import styles from './index.module.css';

export const TournamentSkinnyCard = ({
  promo = {},
  setIsImageLoadError,
  isImageLoadError,
  promoTags,
  tournamentCurrency,
  formattedTournamentPrize,
  getCardContentSettingsParams,
  promoShortDescription,
  handleClickPromo,
  isItemInfoSkeletonShown,
  currentDefaultImageLink,
  currentDefaultImageLinkDark,
  currentImagesPerLanguage,
  realPageType
}) => {
  const { language, t } = useI18n();
  const {
    promoId,
    titleTranslationKey,
    tournamentId,
    type,
    tags,
    showTimerInsteadPeriod,
    periodStart,
    periodEnd,
    showFrom,
    settingsPerCurrency = []
  } = promo;

  const { pathname } = useLocation();
  const {
    isDescriptionShown,
    isTakePartButtonShown,
    isTimerShown,
    isYouAreInButtonShown
  } = useGetCardContentSettings({
    ...getCardContentSettingsParams
  });

  const getPromoImageByTheme = useGetPromoImageByTheme({
    isNeedWideImage: false
  });

  const defaultTournamentImage = getPromoImageByTheme(
    currentDefaultImageLink,
    currentDefaultImageLinkDark
  );

  const promoImage = getPromoImage(
    settingsPerCurrency,
    currentImagesPerLanguage,
    language,
    realPageType,
    tournamentCurrency,
    getPromoImageByTheme
  );

  const onOptimoveLog = useLogPromoOptimove({
    eventName: OPTIMOVE_EVENTS.TOURNAMENT_TAKE_PART,
    promoId
  });

  return (
    <Box
      className={styles.promotionsItemContainer}
      onClick={handleClickPromo}
      direction="column"
      justify="start"
      align="center"
    >
      <Box
        className={clsx([
          styles.promotionsItemWrapper,
          isImageLoadError && styles.promotionsItemWrapperError
        ])}
        justify="center"
      >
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

        <Tags tags={tags} promoTagsConfig={promoTags} showFrom={showFrom} />
        <Box
          className={styles.tournamentImagePrizeAndTimer}
          justify="between"
          align="end"
          width="100%"
        >
          {formattedTournamentPrize && (
            <Box direction="column">
              <AText breed="R" size="s" color="txt_color_1">
                {t('web.tournaments.prize.label')}
              </AText>
              <Box
                gap="xs"
                padding="xs xs 0 0"
                className={styles.tournamentImagePrizeTxtWrapper}
              >
                <AText
                  className={styles.tournamentImagePrizeTxt}
                  breed="BU"
                  color="accent_color_2"
                >
                  {formattedTournamentPrize}
                </AText>
                <AText
                  className={styles.tournamentImagePrizeTxt}
                  breed="BU"
                  color="accent_color_2"
                >
                  {tournamentCurrency}
                </AText>
              </Box>
            </Box>
          )}
          {isTimerShown && (
            <Box padding="m 0 0 0" className={styles.dateTimeContainer}>
              <DateTime
                showTimerInsteadPeriod={showTimerInsteadPeriod}
                periodStart={periodStart}
                periodEnd={periodEnd}
                isPromoItem={true}
                dateTextColor="po_txt_color_1"
                dateTextSize="l"
                className={styles.dateTimeWrapper}
                classNames={{ periodDateText: styles.periodDateText }}
                isColumnDirection={true}
                activePromoType={PROMOTION_ITEM_TYPES[type]}
                finishedTextColor="state_info"
                isPeriodLabelVisible={false}
              />
            </Box>
          )}
        </Box>
      </Box>

      <Box
        direction="column"
        justify="between"
        align="center"
        className={styles.contentContainer}
      >
        {isItemInfoSkeletonShown ? (
          <TournamentItemInfoSkeleton />
        ) : (
          <>
            <Box
              className={styles.tournamentTitleDescriptionWrapper}
              direction="column"
              align="start"
            >
              <Box
                align="center"
                direction="column"
                className={styles.tournamentItemTitlePrize}
              >
                <Box justify="center">
                  <AText
                    className={styles.promoTitle}
                    breed="BU"
                    size="m"
                    color="txt_color_1"
                    data-role="tournaments-item-title"
                    align="center"
                  >
                    {t(`${titleTranslationKey}`, promoId)}
                  </AText>
                </Box>
              </Box>
              {isDescriptionShown && (
                <Box padding="s 0 0 0">
                  <AText
                    breed="R"
                    size="m"
                    color="txt_color_1"
                    align="left"
                    className={styles.shortDescription}
                  >
                    {t(promoShortDescription)}
                  </AText>
                </Box>
              )}
            </Box>
            {isTakePartButtonShown && (
              <Box className={styles.buttonWrapper}>
                <TournamentTakePartButton
                  loginRedirectTo={pathname}
                  tournamentId={tournamentId}
                  promoId={promoId}
                  isNextButton={true}
                  size="l"
                  onClick={onOptimoveLog}
                />
              </Box>
            )}
            {isYouAreInButtonShown && (
              <Box className={styles.buttonWrapper}>
                <Button
                  intent="primary"
                  size="l"
                  actionType="color2"
                  disabled={true}
                  fullWidth={true}
                  data-role="tournaments-item-you-are-in-btn"
                >
                  {t('web.tournaments.lobby.isparticipate')}
                </Button>
              </Box>
            )}
          </>
        )}
      </Box>
    </Box>
  );
};
