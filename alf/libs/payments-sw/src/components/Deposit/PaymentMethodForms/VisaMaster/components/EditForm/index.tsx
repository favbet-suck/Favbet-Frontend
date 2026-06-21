import { FC, useContext } from 'react';
import { noop } from 'lodash-es';
import { SiteSettingsContext } from '@namespace/cms';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { PAYMENT_SYSTEMS_COMPONENTS_MAP } from '../../../../../../constants/formComponents';
import { CARD_HOLDER_NAME_FORM_COMPONENT } from '../../../../PaymentForms/BC/constants';
import { EditFormProps, OnSubmitData } from './types';

import styles from '../../index.module.css';

const EditForm: FC<EditFormProps> = ({
  handleSubmit,
  isCreatingTransaction,
  defaultValues,
  hideModal = noop,
  isHolderNameRequired,
  shouldValidateOnOpen
}) => {
  const { t } = useI18n();
  // @ts-expect-error: TODO: remove once typescript will be added SiteSettingsContext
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
          disabled: true
        },
        {
          type: FORM_COMPONENTS_TYPES.CARD_EXPIRATION_DATE,
          name: 'expiryDate',
          isMinDateCardCheckDisabled,
          isMaxDateCardCheckDisabled,
          placeholder: t('web.balance.sw.forms.MmYy'),
          noErrorMsg: true,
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
    ...(isHolderNameRequired
      ? [
          {
            ...CARD_HOLDER_NAME_FORM_COMPONENT,
            shouldValidateOnOpen,
            classNames: {
              wrapperClassName: styles.fieldWrapperS,
              labelClassName: styles.labelClassName
            }
          }
        ]
      : []),
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      label: 'web.balance.sw.cardName',
      name: 'description',
      placeholder: 'web.balance.sw.cardIdentify',
      hint: t('web.balance.sw.cardSymbols'),
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.MAX_LENGTH_VALIDATOR,
          parameters: [15]
        }
      ],
      classNames: {
        wrapperClassName: styles.fieldWrapperS,
        labelClassName: styles.labelClassName
      }
    },
    {
      type: FORM_COMPONENTS_TYPES.FORM_ROW,
      name: 'modalButtons',
      fields: [
        {
          type: FORM_COMPONENTS_TYPES.BUTTON,
          value: 'web.pankeeper.cancel',
          onClick: hideModal,
          size: 'l',
          intent: 'secondary',
          actionType: 'color1'
        },
        {
          type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
          value: 'web.pankeeper.save'
        }
      ],
      classNames: {
        containerClassName: `${styles.buttonWrapper} ${styles.buttonsRow}`
      }
    }
  ];

  const onSubmit = (data: OnSubmitData) => {
    handleSubmit(data);
    return hideModal();
  };

  return (
    <FormBuilder
      wrapperClassName={styles.modalFormWrapper}
      components={formComponents}
      componentsMap={PAYMENT_SYSTEMS_COMPONENTS_MAP}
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
