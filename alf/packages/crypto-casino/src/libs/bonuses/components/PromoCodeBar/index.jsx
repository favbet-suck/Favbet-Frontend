import { useCallback } from 'react';
import { AText, Box } from '@alf/uikit';
import { bonusesActions, setUserPromoCode } from '@namespace/bonuses';
import { FormBuilder, useFormMethods } from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useUserStore } from '@namespace/user/src/store';
import {
  defaultValues,
  promoCodeResponseMessages,
  promoInputGroup
} from './constants';

import styles from './index.module.css';

const { SET_IS_UPDATE_FREE_SPIN_BONUS_LIST, SET_IS_UPDATE_FUNDS_BONUS_LIST } =
  bonusesActions;

export const PromoCodeBar = () => {
  const { t } = useI18n();
  const userId = useUserStore('id');
  const { errorNotification, successNotification } = useNotifications();

  const formMethods = useFormMethods({
    defaultValues
  });

  const { resetField } = formMethods;

  const sendPromoCode = useCallback(
    async ({ promocode }) => {
      if (promocode && promocode.trim().length > 0) {
        const response = await setUserPromoCode({
          promocode,
          user_id: userId
        });
        if (response !== 0) {
          errorNotification(
            t(
              promoCodeResponseMessages[response],
              'web.bonuses.promocode.error'
            )
          );
        } else {
          successNotification(t(promoCodeResponseMessages[response]));
          resetField('promocode');
          SET_IS_UPDATE_FREE_SPIN_BONUS_LIST(true);
          SET_IS_UPDATE_FUNDS_BONUS_LIST(true);
        }
      }
    },
    [userId]
  );

  return (
    <Box className={styles.wrapper} align="center">
      <AText color="input_help_txt" size="s">
        {t('web.bonuses.promocode.description')}
      </AText>
      <Box className={styles.formContainer}>
        <FormBuilder
          components={[promoInputGroup]}
          formConfig={{ defaultValues }}
          formMethods={formMethods}
          onSubmit={sendPromoCode}
          wrapperClassName={styles.form}
        />
      </Box>
    </Box>
  );
};
