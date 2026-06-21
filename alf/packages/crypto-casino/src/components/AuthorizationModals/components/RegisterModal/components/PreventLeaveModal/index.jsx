import { useEffect, useRef } from 'react';
import { AText, Box, Button, Overlay } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useCloseMobilePopupWithSlide, useFixScroll } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import {
  COOKIES_KEYS,
  getCookie,
  SESSION_STORAGE_KEYS,
  setSessionStorageValue
} from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useAuthorizationModal } from '@namespace/page-in-modal';
import { useUserStore } from '@namespace/user/src/store';
import { BonusCard } from './BonusCard';

import styles from './index.module.css';

export const PreventLeaveModal = ({ closePreventModal }) => {
  const { t } = useI18n();
  const rootRef = useRef(null);

  const { close: closeModal } = useAuthorizationModal();
  const { handleTouchStart, handleTouchEnd, handleTouchMove, style } =
    useCloseMobilePopupWithSlide({
      closeModal: closePreventModal,
      swipeDirectionMode: 'vertical'
    });
  const { settings: userSettings = {}, id: userId } = useUserStore([
    'settings',
    'id'
  ]);
  const { bTag = {} } = userSettings;
  const { affiliateId } = bTag;
  const cookieCountry = getCookie(COOKIES_KEYS.COUNTRY_ID, '');

  useFixScroll('PreventLeaveModal', rootRef, true);

  const { isDesktop } = useDeviceStore();

  const handleContentClick = (event) => {
    event.stopPropagation();
  };

  useEffect(() => {
    logAction(LOG_ACTIONS.REGISTRATION_BONUS_POPUP_SHOWN, {
      affiliate_id: affiliateId,
      userId,
      country: cookieCountry || 'TD'
    });
    setSessionStorageValue(
      SESSION_STORAGE_KEYS.REGISTRATION_LEAVE_BONUS_POPUP_SHOWN,
      true
    );
  }, []);

  return (
    <Overlay
      classNames={{
        wrapperClass: styles.overlay
      }}
      {...(!isDesktop && { onClick: closeModal })}
    >
      <Box
        ref={rootRef}
        direction="column"
        className={styles.container}
        onClick={handleContentClick}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={style}
      >
        {isDesktop ? (
          <Box className={styles.closeIcon}>
            <Icon
              size="s"
              name="icons/general/action/close"
              color="po_txt_color_1"
              onClick={closePreventModal}
            />
          </Box>
        ) : (
          <Box className={styles.swipeDown} />
        )}
        <Box direction="column" gap="xs">
          <AText
            component="p"
            size="2xl"
            align="center"
            className={styles.title}
          >
            {t('web.register.bonus.popup.title')}
          </AText>
          <AText color="input_help_txt" breed="B">
            {t('web.preventLeaveModal.subtitle')}
          </AText>
        </Box>
        <Box className={styles.body}>
          <BonusCard />
          <Box direction={isDesktop ? 'row' : 'column'} gap="s">
            <Button
              size="s"
              intent="secondary"
              actionType="color1"
              onClick={() => closeModal()}
              className={styles.button}
            >
              {t('web.register.bonus.popup.buttonClose')}
            </Button>
            <Button
              size="s"
              intent="primary"
              actionType="color1"
              onClick={closePreventModal}
              className={styles.button}
            >
              {t('web.register.bonus.popup.button')}
            </Button>
          </Box>
        </Box>
      </Box>
    </Overlay>
  );
};
