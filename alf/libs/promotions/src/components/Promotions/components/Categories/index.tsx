import { useMemo } from 'react';
import { AText, Box } from '@alf/uikit';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { LocalizedLink, useI18n, useLocation } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useUserSegmentsIncludes } from '@namespace/segments';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { DEFAULT_ACTIVE_TAG, PROMO_TYPES } from '../../../../constants';
import { EnabledPromoTypes } from '../../../../hooks/usePromotionsRoutes/types';
import { PromoConfig } from '../../../../store/normalize/types';

import styles from './index.module.css';

type CategoriesProps = {
  enabledPromoTabs: EnabledPromoTypes;
  normalizedPromoTabs: PromoConfig;
  activeCategory: string;
};

type AdditionalPromoCategory = {
  iconUrl: string;
  tag: string;
  title: string;
  enabled: boolean;
};

type PromoCategoryKey = Exclude<keyof PromoConfig, 'tabsPosition'>;

export const Categories = ({
  enabledPromoTabs = [],
  normalizedPromoTabs = {},
  activeCategory = ''
}: CategoriesProps) => {
  const { t, language } = useI18n();
  const { promotions } = useGeneralRoutes();
  const { pathname } = useLocation();
  const filteredSegments = useUserSegmentsIncludes();
  const {
    additionalPromoCategories = [],
    isShowTagForWidgetCategory = false
  }: {
    additionalPromoCategories?: AdditionalPromoCategory[];
    isShowTagForWidgetCategory?: boolean;
  } = useOtherSettings();
  const { userInfoLoaded } = useUserInfoLoaded();

  const preparedCategories = useMemo(
    () =>
      enabledPromoTabs
        .map((category) => {
          const tagPath =
            Object.values(
              normalizedPromoTabs[category as PromoCategoryKey]?.categories ??
                {}
            )[0]?.categoryName || DEFAULT_ACTIVE_TAG;

          const isWidget = category === PROMO_TYPES.widget;

          if (isWidget) {
            const { pageURL, logoURL, titleTranslationKey, userSegments } =
              normalizedPromoTabs[PROMO_TYPES.widget] || {};
            const isWidgetInSegments = filteredSegments(userSegments);

            if (!userInfoLoaded || !isWidgetInSegments) {
              return null;
            }

            return {
              link: `${pathname}${pageURL}`,
              category,
              icon: logoURL,
              title: titleTranslationKey ? t(titleTranslationKey) : ''
            };
          }

          return {
            link: `${promotions}/${category}/${tagPath}`,
            category
          };
        })
        .filter((tab) => !!tab),
    [
      enabledPromoTabs,
      normalizedPromoTabs,
      promotions,
      userInfoLoaded,
      language,
      pathname
    ]
  );

  return (
    <Box className={styles.categoriesWrapper}>
      {preparedCategories?.map(({ link, category, icon, title }) => {
        const isActive = category === activeCategory;
        const isShowTag = isShowTagForWidgetCategory && category === 'widget';

        return (
          <LocalizedLink
            to={link}
            className={styles.filtersContainerItem}
            data-role={`promotions-category-${category}`}
            key={category}
          >
            <Box align="center">
              <Icon
                className={styles.filterItemIcon}
                size="s"
                name={icon || `icons/nav_menu/${category}`}
                color={`accent_color_${isActive ? '3' : '2'}`}
              />
              <AText
                breed="BU"
                size="m"
                color={`accent_color_${isActive ? '3' : '2'}`}
              >
                {title || t(`web.${category}.lobby.title`)}
              </AText>
              {isShowTag && (
                <AText
                  className={styles.widgetTag}
                  breed="BU"
                  color="txt_color_4"
                  size="2xs"
                >
                  {t('web.lobby.widget.tag1')}
                </AText>
              )}
            </Box>
          </LocalizedLink>
        );
      })}
      {additionalPromoCategories.length > 0 &&
        additionalPromoCategories.map(({ iconUrl, tag, title, enabled }) =>
          enabled ? (
            <Box key={title}>
              <Box className={styles.additionalCategory} align="start">
                <div>
                  <Icon
                    className={styles.filterItemIcon}
                    size="s"
                    name={iconUrl}
                  />
                </div>
                <AText className={styles.filterItem} breed="BU" size="m">
                  {t(title)}
                </AText>
              </Box>
              <AText
                className={styles.tag}
                breed="BU"
                color="txt_color_4"
                size="xs"
              >
                {t(tag)}
              </AText>
            </Box>
          ) : null
        )}
    </Box>
  );
};
