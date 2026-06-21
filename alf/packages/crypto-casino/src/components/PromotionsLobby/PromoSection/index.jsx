import { useRef, useState } from 'react';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { AText, Box, Button } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { scrollToElement } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { PromotionsItemWrapper } from '@namespace/promotions';

import styles from './index.module.css';

export const PromoSection = ({
  name,
  lobbyGap = 's',
  promos = [],
  isUseShowMoreSplitButton = false,
  customTitleKey,
  Component,
  tournamentCardSize,
  className,
  componentClassName,
  containerClassName,
  showConfig = {}
}) => {
  const scrollTitleRef = useRef(null);
  const { isMobile, isDesktop } = useDeviceStore();

  const MAX_ITEMS = isDesktop
    ? 6
    : (!isEmpty(showConfig) && showConfig[name]) || 3;

  const [visibleItems, setVisibleItems] = useState(MAX_ITEMS);
  const [isExpanded, setIsExpanded] = useState(false);

  const showMoreItems = () => {
    setVisibleItems((prev) => prev + MAX_ITEMS);
  };

  const showAllItems = () => {
    setVisibleItems(promos.length);
    setIsExpanded(true);
  };

  const showLessItems = () => {
    setVisibleItems(MAX_ITEMS);
    setIsExpanded(false);
    scrollToElement(scrollTitleRef.current, 'smooth', 15);
  };

  const { t } = useI18n();
  const mapPromos = isUseShowMoreSplitButton
    ? promos.slice(0, visibleItems)
    : promos;

  const ActualComponent = Component || PromotionsItemWrapper;

  return (
    <Box
      gap="m"
      direction="column"
      padding={!isDesktop && 'm 0'}
      className={clsx(styles.promoSection, className)}
    >
      <AText size="xl" breed="B" ref={scrollTitleRef}>
        {t(customTitleKey || `web.promos.sections.${name}`)}
      </AText>

      <Box
        gap={lobbyGap}
        className={clsx(styles.promoContainer, containerClassName)}
      >
        {mapPromos.map((promo, index) => (
          <ActualComponent
            key={promo.promoId}
            promo={promo}
            index={index + 1}
            tagPath="all"
            isNeedWideImage={false}
            isNeedLink={true}
            className={clsx(
              {
                [styles.promoItem]: !Component && !isDesktop
              },
              componentClassName
            )}
            tournamentCardSize={tournamentCardSize}
          />
        ))}
      </Box>
      {visibleItems < promos.length && isUseShowMoreSplitButton && (
        <Box
          className={styles.showMoreButtonWrapper}
          width="100%"
          align="center"
        >
          <Button
            size="l"
            intent={isMobile ? 'primary' : 'quaternary'}
            actionType={isMobile ? 'color2' : 'color3'}
            fullWidth={true}
            onClick={isDesktop ? showMoreItems : showAllItems}
          >
            <AText size="m" breed="B">
              {t(`web.promos.sections.showMore`)}
            </AText>
          </Button>
        </Box>
      )}
      {!isDesktop && isExpanded && isUseShowMoreSplitButton && (
        <Box
          className={styles.showMoreButtonWrapper}
          width="100%"
          align="center"
        >
          <Button
            size="l"
            intent={isMobile ? 'primary' : 'quaternary'}
            actionType={isMobile ? 'color2' : 'color3'}
            fullWidth={true}
            onClick={showLessItems}
          >
            <AText size="m" breed="B">
              {t(`web.promos.sections.showLess`)}
            </AText>
          </Button>
        </Box>
      )}
    </Box>
  );
};
