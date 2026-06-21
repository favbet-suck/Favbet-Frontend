import { MouseEvent, useCallback, useMemo, useRef, useState } from 'react';
import { AText, Box, useOnClickOutside } from '@alf/uikit';
import { useSiteSettings } from '@namespace/cms';
import { Loader } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { CHANCE_BET } from '../../constants';
import { formatType } from '../../utils/formatType';
import { Coupon } from './components/Coupon';
import { SocialNetworkMenuItem } from './components/SocialNetworkMenuItem';
import { useShareToSocialNetwork } from './hooks/useShareToSocialNetwork';
import { MENU_ITEMS } from './constants';
import { BetDetails } from './types';

import styles from './index.module.css';

type ShareBetProps = {
  betData: BetDetails;
  withLabel?: boolean;
  padding?: string;
  className?: string;
};

export const ShareBet = ({
  betData,
  withLabel = false,
  padding = 's',
  className
}: ShareBetProps) => {
  const { t } = useI18n();
  const { isDesktopDevice } = useDeviceStore();
  const {
    otherSettings: {
      userSettings: { isShowShareBetDesktop, isShowShareBetMobile }
    }
  } = useSiteSettings();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const containerRef = useRef(null);
  const {
    cardcontainerCcType,
    cardSumIn,
    elements = [],
    cardResult,
    secondChanceCandidate
  } = betData;

  const logAttributes = useMemo(
    () => ({
      bet_type: secondChanceCandidate
        ? CHANCE_BET
        : formatType(Number(cardcontainerCcType)),
      bet_amount: cardSumIn ?? 0,
      markets_count: elements.length,
      bet_state: cardResult ?? ''
    }),
    [
      cardResult,
      cardSumIn,
      cardcontainerCcType,
      secondChanceCandidate,
      elements.length
    ]
  );

  const onCloseMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  const { couponRef, selectedLink, setSelectedLink } = useShareToSocialNetwork({
    onCloseMenu,
    logAttributes
  });

  const onOpenMenu = useCallback(
    async (e: MouseEvent<HTMLElement>) => {
      e.stopPropagation();
      setIsOpen(true);

      if (!isDesktopDevice) {
        setSelectedLink('navigator');
      }
    },
    [isDesktopDevice, setSelectedLink]
  );

  useOnClickOutside(onCloseMenu, containerRef);

  if (!(isDesktopDevice ? isShowShareBetDesktop : isShowShareBetMobile)) {
    return null;
  }

  return (
    <Box padding={padding} className={className}>
      <div className={styles.wrapper}>
        {Boolean(selectedLink) && !isDesktopDevice && (
          <Loader color="accent_color_2" isOverlay={true} />
        )}
        <Box
          data-role="share-bet-button"
          align="center"
          justify="center"
          className={styles.shareButton}
          onClick={onOpenMenu}
        >
          <Icon
            size="s"
            className={styles.shareButtonIcon}
            name="icons/general/action/share-arrow"
          />
          {withLabel && (
            <AText
              breed="BU"
              size="m"
              color="btn_quaternary_color_1"
              className={styles.shareLabel}
            >
              {t('web.bets.betssport.sharebet.btn')}
            </AText>
          )}
        </Box>
        <div className={styles.couponWrapper} ref={couponRef}>
          <Coupon betData={betData} />
        </div>
        {isOpen && isDesktopDevice && (
          <div ref={containerRef}>
            <Box
              data-role="user-menu-wrapper"
              className={styles.general}
              direction="column"
            >
              {MENU_ITEMS.map(({ icon, title, link }) => (
                <SocialNetworkMenuItem
                  key={title}
                  icon={icon}
                  title={title}
                  isLoading={link === selectedLink}
                  onSelectLinkToShare={() => setSelectedLink(link)}
                />
              ))}
            </Box>
          </div>
        )}
      </div>
    </Box>
  );
};
