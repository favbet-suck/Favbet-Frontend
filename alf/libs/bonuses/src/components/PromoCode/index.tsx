import { useCallback } from 'react';
import { Box, InfoMessage } from '@alf/uikit';
import { BonusHunterWrapper, SelfExcludedWrapper } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { PersonalOfficeWrapper } from '../../../../account';
import { setUserPromoCode } from '../../api/setUserPromoCode';

import styles from './index.module.css';

const PromoCode = () => {
  const { t } = useI18n();
  const { errorNotification, successNotification } = useNotifications();

  const defaultValues = {
    promoCode: ''
  };

  const sendPromoCode = useCallback(
    async ({ promoCode }: { promoCode: string }) => {
      if (promoCode && promoCode.trim().length > 0) {
        const response = await setUserPromoCode({
          promocode: promoCode
        });

        if (response !== 0) {
          errorNotification(t('accountingMessages.bunuses.promoCode.error'));
        } else {
          successNotification(
            t('accountingMessages.bunuses.promoCode.success')
          );
        }
      } else {
        errorNotification(t('accountingMessages.accounting_error_fatal_1502'));
      }
    },
    [setUserPromoCode]
  );
  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'promoCode',
      label: 'personalOffice.bonuses.promoCode',
      placeholder: 'personalOffice.bonuses.enterPromoCode',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      classNames: {
        wrapperClassName: styles.promoCodeInput
      }
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'personalOffice.bonuses.usePromoCodes'
    }
  ];
  return (
    <Box component={PersonalOfficeWrapper} direction="column">
      <Box direction="column" className={styles.promocodeWrapper}>
        <InfoMessage icon="info">
          {t('personalOffice.promoCode.info')}
        </InfoMessage>
        <FormBuilder
          components={componentsList}
          onSubmit={sendPromoCode}
          formConfig={{ defaultValues }}
        />
      </Box>
    </Box>
  );
};

const WrappedPromoCode = () => (
  <SelfExcludedWrapper>
    <BonusHunterWrapper>
      <PromoCode />
    </BonusHunterWrapper>
  </SelfExcludedWrapper>
);

export default WrappedPromoCode;
