import { useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { Box } from '@alf/uikit';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useGetURLFilters, WIDGET_TYPES } from '@namespace/games';
import { useI18n, useLocation } from '@namespace/i18n';
import {
  POPUP_TYPE,
  useGameListPopups
} from '../../../../hooks/useGameListPopups';
import { useGetCategoriesList } from '../../hooks';
import SliderItem from './components/SliderItem';

import styles from './index.module.css';

export const Filters = ({
  config,
  casinoType,
  className,
  customCategories,
  isStickyType
}) => {
  const sliderRef = useRef(null);
  const { categoriesById, getLink } = useGetCategoriesList({
    ...config,
    casinoType
  });
  const { openPopup, Popups } = useGameListPopups(casinoType);

  const { t } = useI18n();

  const [selectedProviderId] = useGetURLFilters(casinoType);
  const { lobbyCategories = [] } = useOtherSettings();
  const { games } = useGeneralRoutes();
  const { hash, search } = useLocation();
  const { categoryLogos = {} } = config;
  const defaultItemLogo = categoryLogos.default;
  const defaultItemLogoActive = categoryLogos.defaultActive;
  const isCollections = selectedProviderId === WIDGET_TYPES.COLLECTIONS;

  useEffect(() => {
    const slider = sliderRef.current;

    if (slider) {
      const activeCategory = slider.querySelector(
        '[data-role="active-category"]'
      );

      if (
        activeCategory &&
        Array.from(slider.children).indexOf(activeCategory) > 2
      ) {
        slider.scrollTo({
          left: activeCategory.offsetLeft - activeCategory.offsetWidth / 2,
          behavior: 'smooth'
        });
      } else {
        slider.scrollTo({ left: 0, behavior: 'smooth' });
      }
    }
  }, [hash, search]);
  const categoriesSlides = useMemo(
    () =>
      lobbyCategories?.map((id) => {
        if (!categoriesById[id]) {
          return null;
        }

        const {
          isActive,
          label,
          logo = defaultItemLogo,
          logoActive = defaultItemLogoActive
        } = categoriesById[id];
        const actualLogo = logo || defaultItemLogo;
        const actualActiveLogo = logoActive || defaultItemLogoActive;

        return (
          <SliderItem
            logo={actualLogo}
            id={id}
            logoActive={actualActiveLogo}
            isActive={isActive && !isCollections}
            label={label}
            key={id}
            link={id === 'all' ? games : getLink(id)}
          />
        );
      }),
    [
      lobbyCategories,
      categoriesById,
      defaultItemLogo,
      defaultItemLogoActive,
      isCollections,
      games,
      getLink
    ]
  );

  const STATIC_ITEMS = [
    {
      logo: '/minio/navigation-menu/providers.svg',
      label: t('casinogames.provider.title'),
      onClick: (e) => {
        e.preventDefault();
        openPopup(POPUP_TYPE.PROVIDER_POPUP);
      }
    },
    {
      logo: '/minio/navigation-menu/themes.svg',
      label: t('casinogames.collections.search.title'),
      onClick: (e) => {
        e.preventDefault();
        openPopup(POPUP_TYPE.COLLECTIONS_POPUP);
      }
    }
  ];

  return (
    <>
      <Box className={clsx([styles.wrapper, isStickyType && styles.sticky])}>
        <Box className={styles.staticBlock}>
          {STATIC_ITEMS.map(({ label, logo, onClick }) => (
            <SliderItem
              key={label}
              className={styles.staticItem}
              logo={logo}
              label={label}
              onClick={onClick}
            />
          ))}
        </Box>

        <Box
          ref={sliderRef}
          data-role="casino-categories"
          className={clsx(styles.slider, className)}
        >
          {!isEmpty(customCategories) ? customCategories : categoriesSlides}
        </Box>
      </Box>
      {createPortal(<Popups />, document.body)}
    </>
  );
};
