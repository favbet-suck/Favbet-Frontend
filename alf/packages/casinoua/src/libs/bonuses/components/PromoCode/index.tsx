import { useCallback } from 'react';
import { AText, Box } from '@alf/uikit';
import { bonusesActions } from '@namespace/bonuses';
import { setUserPromoCode } from '@namespace/bonuses/src/api/setUserPromoCode';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useNotifications } from '@namespace/notifications';
import { PROMO_CODE_ERROR_TEXT_LIST } from '../../constants';

import styles from './index.module.css';

const { SET_IS_UPDATE_FREE_SPIN_BONUS_LIST, SET_IS_UPDATE_FUNDS_BONUS_LIST } =
  bonusesActions;

type PromoCodeErrorCode = keyof typeof PROMO_CODE_ERROR_TEXT_LIST;

export const PromoCode = () => {
  const { t } = useI18n();
  const { errorNotification, successNotification } = useNotifications();

  const defaultValues = {
    promoCode: ''
  };

  const sendPromoCode = useCallback(
    // TODO: Fix unknown type for actions (TS)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    async ({ promoCode }: { promoCode: string }, actions: any) => {
      if (promoCode && promoCode.trim().length > 0) {
        const response = await setUserPromoCode({
          promocode: promoCode
        });
        if (response !== 0) {
          errorNotification(
            t(PROMO_CODE_ERROR_TEXT_LIST?.[response as PromoCodeErrorCode]) // TODO: Fix "as" for TS
          );
        } else {
          successNotification(t('web.bonuses.promocode.success'));
          actions.reset({ values: defaultValues });
          SET_IS_UPDATE_FUNDS_BONUS_LIST(true);
          SET_IS_UPDATE_FREE_SPIN_BONUS_LIST(true);
        }
      }
    },
    [setUserPromoCode]
  );

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'promoCode',
      placeholder: 'web.bonuses.promocode.enter.promocode',
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.REQUIRED,
          parameters: ['web.bonuses.promocode.requiredfield']
        }
      ],
      size: 'm',
      iconSize: 's',
      iconLeft: (
        <Icon
          className={styles.icon}
          color="input_dropdown_accent_color"
          size="s"
          name="icons/general/bonuses"
        />
      ),
      classNames: {
        wrapperClassName: styles.promoCodeInput
      }
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      intent: 'quaternary',
      iconOnly: true,
      size: 'xl',
      iconRight: (
        <Icon
          color="input_dropdown_accent_color"
          name="icons/general/right_s"
        />
      ),
      classNames: { className: styles.button }
    }
  ];

  return (
    <Box className={styles.promocodeWrapper}>
      <Box className={styles.promocodeBlock}>
        <Box className={styles.bg} />

        <Box className={styles.promocodeContent}>
          <Box direction="column" className={styles.promoCodeTitle}>
            <AText breed="B" size="m">
              {t('web.bonuses.promocode.desc.title')}
            </AText>
            <AText breed="R" size="m">
              {t('web.bonuses.promocode.description')}
            </AText>
          </Box>
          <FormBuilder
            components={componentsList}
            onSubmit={sendPromoCode}
            formConfig={{ defaultValues }}
            wrapperClassName={styles.formClassName}
          />
        </Box>
      </Box>
    </Box>
  );
};
