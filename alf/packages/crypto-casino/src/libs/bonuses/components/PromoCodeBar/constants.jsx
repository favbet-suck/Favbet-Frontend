import { FORM_COMPONENTS_TYPES } from '@namespace/forms';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

const promoField = {
  type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
  name: 'promocode',
  placeholder: 'web.bonuses.promocode.placeholder',
  size: 's',
  iconLeft: (
    <Icon name="icons/nav_menu/promotion-transactions" iconColor="input_txt" />
  ),
  classNames: {
    containerClassName: styles.fieldWrap
  }
};

const submitButton = {
  type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
  value: 'web.bonuses.promocode.activate',
  size: 'm',
  actionType: 'color2',
  classNames: {
    className: styles.submitButton
  }
};

export const defaultValues = {
  promocode: ''
};

export const promoCodeResponseMessages = {
  0: 'web.bonuses.promocode.success',
  7: 'web.bonuses.promocode.error',
  10: 'web.bonuses.promocode.error.bonushunter'
};

export const promoInputGroup = {
  type: FORM_COMPONENTS_TYPES.FORM_ROW,
  name: 'promo',
  fields: [promoField, submitButton]
};
