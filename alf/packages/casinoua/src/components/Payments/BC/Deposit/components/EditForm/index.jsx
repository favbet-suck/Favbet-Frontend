import { useContext } from 'react';
import { noop } from 'lodash-es';
import { SiteSettingsContext } from '@namespace/cms';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { PAYMENT_SYSTEMS_COMPONENTS_MAP_BC_FORM } from '@namespace/payments-sw';

import styles from '../../index.module.css';

const EditForm = ({
  handleSubmit,
  isCreatingTransaction,
  defaultValues,
  hideModal = noop
}) => {
  const { t } = useI18n();
  const [siteSettings] = useContext(SiteSettingsContext);
  const { otherSettings = {} } = siteSettings;
  const { isMinDateCardCheckDisabled, isMaxDateCardCheckDisabled } =
    otherSettings;

  const formComponents = [
    {
      type: FORM_COMPONENTS_TYPES.FORM_ROW,
      name: 'card',
      label: 'web.balance.sw.card',
      fields: [
        {
          type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
          name: 'cardMask',
          size: 'm',
          disabled: true,
          iconLeft: (
            <Icon
              className={styles.icon}
              size="s"
              name="icons/general/credit_card"
            />
          ),
          classNames: {
            inputClassName: styles.inputClass
          }
        },
        {
          type: FORM_COMPONENTS_TYPES.CARD_EXPIRATION_DATE,
          name: 'expiryDate',
          size: 'm',
          isMinDateCardCheckDisabled,
          isMaxDateCardCheckDisabled,
          extraPadding: true,
          placeholder: 'MM/YY',
          noErrorMsg: true,
          specificHighlight: true,
          validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
          classNames: {
            datePickerWrapperClassName: styles.shortFieldWrapper
          }
        }
      ],
      classNames: {
        containerClassName: styles.rowContainer,
        labelClassName: styles.labelClassName
      }
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      label: 'web.balance.sw.cardName',
      name: 'description',
      placeholder: 'web.balance.sw.cardIdentify',
      hint: t('web.balance.sw.cardSymbols'),
      size: 'm',
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.MAX_LENGTH_VALIDATOR,
          parameters: [15]
        }
      ],
      classNames: {
        wrapperClassName: styles.fieldWrapperM,
        inputClassName: styles.inputClass
      }
    },
    {
      type: FORM_COMPONENTS_TYPES.FORM_ROW,
      name: 'modalButtons',
      fields: [
        {
          type: FORM_COMPONENTS_TYPES.BUTTON,
          classNames: {
            className: styles.button
          },
          intent: 'primary',
          actionType: 'color2',
          value: 'web.pankeeper.cancel',
          onClick: hideModal,
          size: 'l'
        },
        {
          type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
          classNames: {
            className: styles.button
          },
          intent: 'primary',
          actionType: 'color1',
          value: 'web.pankeeper.save'
        }
      ],
      classNames: {
        containerClassName: styles.buttonsRow
      }
    }
  ];

  const onSubmit = (data) => {
    handleSubmit(data);
    return hideModal();
  };

  return (
    <FormBuilder
      wrapperClassName={styles.modalFormWrapper}
      components={formComponents}
      componentsMap={PAYMENT_SYSTEMS_COMPONENTS_MAP_BC_FORM}
      onSubmit={onSubmit}
      formConfig={{
        mode: 'onBlur',
        defaultValues
      }}
      formProps={{ isLoading: isCreatingTransaction }}
    />
  );
};

export default EditForm;
