import { FC } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon, Image } from '@namespace/icons2';

import styles from './index.module.css';

type NoBonusConfirmationPageType = {
  onPreviousStep: () => void;
  onClose: () => void;
};

export const NoBonusConfirmationPage: FC<NoBonusConfirmationPageType> = ({
  onPreviousStep,
  onClose
}) => {
  const { t } = useI18n();
  const { isDesktop }: { isDesktop?: boolean } = useDeviceStore();
  return (
    <Box direction="column" className={styles.wrapper} gap="ms">
      <div className={styles.closeIcon}>
        <Icon
          size="l"
          name="icons/general/action/close"
          color="white"
          onClick={() => {
            logAction(LOG_ACTIONS.REGISTRATION_BONUS_POPUP_CONFIRMATION_CLOSE);
            onClose();
          }}
        />
      </div>
      <Image
        name="general/attention2"
        height="115px"
        alt="attention"
        className={styles.image}
      />
      <Box direction="column" gap="ms" bottom="m">
        <AText breed="BU" size="2xl" align="center">
          {t('web.registration.bonuspopup.confirmation.title.1')}
        </AText>
        <AText breed="R" size="l" align="center" className={styles.subtitle}>
          {t('web.registration.bonuspopup.confirmation.title.2')}
        </AText>
      </Box>
      <Box direction="column" gap="s" className={styles.buttonsContainer}>
        <Button
          size={isDesktop ? 'm' : 'l'}
          actionType="color4"
          onClick={() => {
            logAction(
              LOG_ACTIONS.REGISTRATION_BONUS_POPUP_CONFIRMATION_BONUS_SELECT
            );
            onPreviousStep();
          }}
        >
          {t('web.registration.bonuspopup.confirmation.select')}
        </Button>
        <Button
          size={isDesktop ? 'm' : 'l'}
          actionType="color2"
          intent="quaternary"
          onClick={() => {
            logAction(LOG_ACTIONS.REGISTRATION_BONUS_POPUP_CONFIRMATION_CLOSE);
            onClose();
          }}
          className={styles.cancelButton}
        >
          {t('web.registration.bonuspopup.confirmation.nobonus')}
        </Button>
      </Box>
    </Box>
  );
};
