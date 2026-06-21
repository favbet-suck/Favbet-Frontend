import { useCallback, useContext, useEffect, useState } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { SiteSettingsContext } from '@namespace/cms';
import { InnerHtmlContent } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { HTMLSnippet } from '@namespace/snippets';
import { useGetImage } from '@namespace/themes';
import { useActiveWalletFields } from '@namespace/user/src/store';
import { PROMO_TIMER_TYPES, PROMO_TYPES } from '../../../constants';
import { PromoItemWrapperProps, SiteSettings } from '../../../store/types';
import getPromoImage from '../../../utils/getPromoImage';
import getPromoItemByCurrency from '../../../utils/getPromoItemByCurrency';
import { BonusTakePartButton } from '../../BonusTakePartButton';
import DateTime from '../../DateTime';
import Tags from '../../Tags';
import { BonusDetailsButton } from './BonusDetailsButton';

import styles from './index.module.css';

const isUsePlex = import.meta.env.IS_USE_PLEX_API_GENERAL?.split(',').includes(
  'promotions'
);

export const BonusItem = ({
  promo: bonus,
  togglePromoItem,
  promoItemActiveId,
  activeTag
}: PromoItemWrapperProps) => {
  const [settings]: [SiteSettings] = useContext(SiteSettingsContext);
  const { promoTags, siteConfig } = settings;
  const { realPageType, isMobile } = useDeviceStore();
  const { currency: userCurrency = null } = useActiveWalletFields(['currency']);
  const { defaultCurrency } = siteConfig;
  const currentCurrency = userCurrency || defaultCurrency;
  const [isError, setIsError] = useState(false);
  const { t, language, f } = useI18n();
  const getImg = useGetImage();
  const logAmplitude = useLogAmplitude();

  const {
    tags,
    type,
    bonusSourceType,
    bonusId,
    promoId,
    showFrom,
    periodStart,
    isBonusActive,
    isBonusFinished,
    bonusTemplateId,
    titleTranslationKey,
    title,
    settingsPerCurrency,
    showTimerInsteadPeriod,
    defaultDescriptionSnippetId,
    defaultDescriptionTranslationKey,
    defaultDescriptionSnippet,
    defaultDescription,
    system = ''
  } = bonus;
  const [currentBonusId, setCurrentBonusId] = useState(bonusId);
  const [isShowTakePart, setIsShowTakePart] = useState(!isBonusActive);

  const isShowMoreOpened = promoId === promoItemActiveId;
  const { defaultImageLink, defaultImageLinkDark, imagesPerLanguage } =
    (isUsePlex ? bonus : bonus[realPageType]) || {};

  const [isParticipateAdded, setIsParticipateAdded] = useState(false);
  const defaultPromoImage = getImg(defaultImageLink, defaultImageLinkDark);

  const [currentScheduleTimerType, setCurrentScheduleTimerType] = useState('');
  const currentDate = f.getDateTime();
  const periodStartDate = f.getDateTime({ date: periodStart });

  const isDisableTakePart =
    currentDate < periodStartDate ||
    currentScheduleTimerType === PROMO_TIMER_TYPES.BEGIN ||
    currentScheduleTimerType === PROMO_TIMER_TYPES.AVAILABLE_AGAIN;

  const onSuccessTakePart = (bonusInstanceId: number) => {
    setIsParticipateAdded(true);

    if (bonusInstanceId) {
      setCurrentBonusId(bonusInstanceId);
      setIsShowTakePart(false);
    }
  };

  const promoImage = getPromoImage(
    settingsPerCurrency,
    imagesPerLanguage,
    language,
    realPageType,
    currentCurrency,
    getImg
  );

  const handleShowMoreClick = useCallback(() => {
    if (!isShowMoreOpened) {
      logAmplitude({
        actionName: LOG_ACTIONS.PROMOS_BONUS_EXPAND,
        attributes: {
          bonus_template_id: Number(bonusTemplateId),
          bonus_name: promoId,
          bonus_source: system?.toLowerCase() === 'bs' ? 'bonus_system' : 'crm',
          ...(activeTag && { category_name: activeTag })
        }
      });
    }

    if (togglePromoItem) {
      togglePromoItem(promoId);
    }
  }, [
    activeTag,
    bonusTemplateId,
    system,
    isShowMoreOpened,
    logAmplitude,
    promoId,
    togglePromoItem
  ]);

  const bonusShortDescription =
    getPromoItemByCurrency(
      settingsPerCurrency,
      currentCurrency,
      language,
      realPageType,
      getImg,
      'descriptionTranslationKey'
    ) || defaultDescriptionTranslationKey;
  const bonusLongDescription =
    getPromoItemByCurrency(
      settingsPerCurrency,
      currentCurrency,
      language,
      realPageType,
      getImg,
      'descriptionSnippetId'
    ) || defaultDescriptionSnippetId;

  useEffect(() => {
    setIsShowTakePart(!isBonusActive);
    setCurrentBonusId(bonusId);
  }, [isBonusActive, bonusId]);

  if (isMobile) {
    return (
      <Box
        className={clsx([
          styles.bonusItemContainer,
          isShowMoreOpened && styles.openedCard
        ])}
        data-role="promo-bonus-item"
        align="center"
        direction="column"
      >
        <Box
          className={styles.mobileBonusWrapper}
          data-role="promo-bonus-item-container"
        >
          <Box
            direction="column"
            className={styles.bonusDescriptionWrapper}
            data-role="promo-bonus-item-description-wrapper"
          >
            <Tags
              className={styles.tags}
              tags={tags}
              promoTagsConfig={promoTags ?? []}
              showFrom={showFrom}
            />
            <Box
              className={styles.bonusTitle}
              justify="start"
              data-role="promo-bonus-item-description-title-wrapper"
            >
              <AText
                breed="BU"
                size="l"
                color="txt_color_3"
                data-role="promo-bonus-item-title"
              >
                {isUsePlex ? title || promoId : t(titleTranslationKey, promoId)}
              </AText>
            </Box>
            <Box
              onClick={() => (togglePromoItem ? togglePromoItem(promoId) : {})}
              className={styles.bonusDescription}
              data-role="promo-bonus-item-description-content-container"
            >
              {!isShowMoreOpened && (
                <div>
                  <AText
                    breed="R"
                    size="m"
                    color="txt_color_7"
                    data-role="promo-bonus-item-description"
                  >
                    {isUsePlex
                      ? defaultDescription
                      : t(bonusShortDescription, promoId)}
                  </AText>
                  <AText
                    onClick={handleShowMoreClick}
                    data-role="bonus-item-moreinfo-btn"
                    className={styles.showMoreBtn}
                    color="txt_link"
                    size="m"
                  >
                    {t(`web.bonuses.button.moreinfo`)}
                  </AText>
                </div>
              )}
              {isUsePlex ? (
                <InnerHtmlContent
                  className={clsx([
                    styles.snippet,
                    !isShowMoreOpened && styles.snippetHide
                  ])}
                  html={defaultDescriptionSnippet}
                />
              ) : (
                <HTMLSnippet
                  className={clsx([
                    styles.snippet,
                    !isShowMoreOpened && styles.snippetHide // should be hide with css because we need to load snippet on page load
                  ])}
                  snippetId={bonusLongDescription}
                />
              )}
            </Box>
          </Box>
          <Box>
            <img
              src={
                (isError ? defaultPromoImage : promoImage) || defaultPromoImage
              }
              className={clsx([styles.bonusImage])}
              onError={() => setIsError(true)}
              alt="bonusImage"
              data-role="promo-bonus-item-image"
            />
          </Box>
        </Box>
        <Box
          direction="column"
          className={styles.bottomBlock}
          data-role="promo-bonus-item-datetime-wrapper"
        >
          <Box
            data-role="promo-bonus-item-datetime"
            align="center"
            className={clsx([
              styles.dateTimeBlock,
              isBonusFinished && styles.finishedBonus
            ])}
          >
            {(isShowTakePart && !isParticipateAdded) || isBonusFinished ? (
              <DateTime
                showTimerInsteadPeriod={showTimerInsteadPeriod}
                dateTextColor="po_txt_color_1"
                dateTextSize="xl"
                activePromoType={PROMO_TYPES[type as keyof typeof PROMO_TYPES]}
                promoData={bonus}
                onScheduleTimerTypeChange={setCurrentScheduleTimerType}
              />
            ) : (
              <Box
                data-role="promo-bonus-item-youarein"
                padding="m 0 s"
                align="center"
              >
                <Icon
                  name="icons/general/state/success"
                  size="s"
                  className={styles.icon}
                  color="accent_color_5"
                  data-role="promo-bonus-item-youarein-icon"
                />
                <AText
                  breed="B"
                  size="l"
                  color="state_success"
                  data-role="promo-bonus-item-youarein-title"
                >
                  {t('web.bonuses.flag.youarein')}
                </AText>
              </Box>
            )}
          </Box>
          {!isBonusFinished && (
            <Box
              className={clsx([
                styles.buttonWrapper,
                !isDisableTakePart && styles.pointer
              ])}
              data-role="button-wrapper"
            >
              {isShowTakePart && !isParticipateAdded ? (
                <BonusTakePartButton
                  bonusSource={system?.toLowerCase()}
                  bonusTemplateId={bonusTemplateId}
                  onSuccessTakePart={onSuccessTakePart}
                  isDisable={isDisableTakePart}
                  promoId={promoId}
                  activeTag={activeTag}
                />
              ) : (
                <BonusDetailsButton
                  bonusId={currentBonusId}
                  bonusSourceType={bonusSourceType}
                  isShowTakePart={isShowTakePart}
                />
              )}
            </Box>
          )}
        </Box>
      </Box>
    );
  }

  return (
    <Box
      className={clsx([
        styles.bonusItemContainer,
        isShowMoreOpened && styles.openedCard
      ])}
      data-role="promo-bonus-item"
      align="center"
    >
      <Box direction="column" className={styles.bonusDescriptionWrapper}>
        <Tags
          className={styles.tags}
          tags={tags}
          promoTagsConfig={promoTags ?? []}
          showFrom={showFrom}
        />
        <Box className={styles.bonusTitle} justify="start">
          <AText
            breed="BU"
            size="l"
            color="txt_color_3"
            data-role="promo-bonus-item-title"
          >
            {isUsePlex ? title || promoId : t(titleTranslationKey, promoId)}
          </AText>
        </Box>
        <Box
          onClick={() => (togglePromoItem ? togglePromoItem(promoId) : {})}
          className={styles.bonusDescription}
        >
          {!isShowMoreOpened && (
            <AText
              breed="R"
              size="m"
              color="txt_color_7"
              data-role="promo-bonus-item-description"
            >
              {isUsePlex
                ? defaultDescription
                : t(bonusShortDescription, promoId)}
              <AText
                onClick={handleShowMoreClick}
                data-role="bonus-item-moreinfo-btn"
                className={styles.showMoreBtn}
                color="txt_link"
                size="m"
              >
                {t(`web.bonuses.button.moreinfo`)}
              </AText>
            </AText>
          )}
          {isUsePlex ? (
            <InnerHtmlContent
              className={clsx([
                styles.snippet,
                !isShowMoreOpened && styles.snippetHide
              ])}
              html={defaultDescriptionSnippet}
            />
          ) : (
            <HTMLSnippet
              className={clsx([
                styles.snippet,
                !isShowMoreOpened && styles.snippetHide // should be hide with css because we need to load snippet on page load
              ])}
              snippetId={bonusLongDescription}
            />
          )}
        </Box>
        <Box
          data-role="promo-bonus-item-datetime"
          className={clsx([
            isBonusFinished ? styles.finishedBonus : styles.dateTimeBlock
          ])}
        >
          {(isShowTakePart && !isParticipateAdded) || isBonusFinished ? (
            <DateTime
              showTimerInsteadPeriod={showTimerInsteadPeriod}
              dateTextColor="po_txt_color_1"
              dateTextSize="xl"
              activePromoType={PROMO_TYPES[type as keyof typeof PROMO_TYPES]}
              promoData={bonus}
              onScheduleTimerTypeChange={setCurrentScheduleTimerType}
            />
          ) : (
            <Box
              data-role="promo-bonus-item-youarein"
              padding="s 0"
              align="center"
            >
              <Icon
                name="icons/general/state/success"
                size="s"
                className={styles.icon}
                color="accent_color_5"
              />
              <AText breed="B" size="l" color="state_success">
                {t('web.bonuses.flag.youarein')}
              </AText>
            </Box>
          )}
        </Box>
        {!isBonusFinished && (
          <Box className={styles.buttonWrapper}>
            {isShowTakePart && !isParticipateAdded ? (
              <BonusTakePartButton
                bonusSource={system.toLowerCase()}
                bonusTemplateId={bonusTemplateId}
                onSuccessTakePart={onSuccessTakePart}
                isDisable={isDisableTakePart}
                promoId={promoId}
                activeTag={activeTag}
              />
            ) : (
              <BonusDetailsButton
                bonusId={currentBonusId}
                bonusSourceType={bonusSourceType}
                isShowTakePart={isShowTakePart}
              />
            )}
          </Box>
        )}
      </Box>
      <Box>
        <img
          src={(isError ? defaultPromoImage : promoImage) || defaultPromoImage}
          className={clsx([styles.bonusImage])}
          onError={() => setIsError(true)}
          alt="bonusImage"
          data-role="promo-bonus-item-image"
        />
      </Box>
    </Box>
  );
};
