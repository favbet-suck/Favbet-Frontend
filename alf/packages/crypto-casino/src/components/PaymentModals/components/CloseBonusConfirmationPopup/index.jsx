import { useEffect } from 'react';
import { AText, Box } from '@alf/uikit';
import { LOCAL_STORAGE_KEYS, setLocalStorageValue } from '@namespace/helpers';
import { Image } from '@namespace/icons2';
import { useDepositBonusConfigByGeo } from '../../../../hooks/useDepositBonusConfigByGeo';
import { CloseFrameConfirmationWrapper } from '../CloseFrameConfirmationWrapper';

import styles from './index.module.css';

export const CloseBonusConfirmationPopup = ({
  t,
  onCloseConfirmation,
  onClosePayment,
  onAccept
}) => {
  const { amount = '', currency = '' } = useDepositBonusConfigByGeo();

  useEffect(() => {
    setLocalStorageValue(LOCAL_STORAGE_KEYS.DEPOSIT_CONFIRM_POPUP_SHOWED, true);
  }, []);

  return (
    <CloseFrameConfirmationWrapper
      onCloseConfirmation={onCloseConfirmation}
      onClosePayment={onClosePayment}
      onAccept={onAccept}
      hideCloseIcon={false}
      buttonsTranslationKeys={{
        accept: 'web.deposit.close.confirmation.button.accept',
        cancel: 'web.deposit.close.confirmation.button.cancel'
      }}
      classNames={{
        containerClassName: styles.container,
        buttonsContainerClassName: styles.buttonsContainer,
        overlayClassName: styles.overlay,
        buttonClassName: styles.button
      }}
    >
      <Box direction="column" align="center" margin="m 0 0">
        <Image
          name="general/deposit_close_submit"
          width={124}
          height={124}
          alt=""
        />
        <AText component="p" align="center" size="2xl" className={styles.title}>
          {t('web.deposit.close.confirmation.title')}
          <AText component="span" size="2xl" color="tag_bg_1">
            &nbsp;
            {t('web.deposit.close.confirmation.bonusValue', [amount, currency])}
            &nbsp;{t('web.deposit.close.confirmation.freespinvalue')}
          </AText>
        </AText>
      </Box>
    </CloseFrameConfirmationWrapper>
  );
};
