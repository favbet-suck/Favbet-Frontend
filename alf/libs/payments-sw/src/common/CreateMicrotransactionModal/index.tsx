import { FC, useCallback, useContext, useMemo } from 'react';
import { AText, Box } from '@alf/uikit';
import { SiteSettingsContext } from '@namespace/cms';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import {
  CardData,
  useCreateMicrotransaction
} from '../../hooks/useCreateMicrotransaction';
import { PaymentFormModal } from '../PaymentFormModal';

import styles from './index.module.css';

interface CreateMicrotransactionModalProps {
  title: string;
  hideModal: () => void;
  fetchCards: () => Promise<void>;
}

export const CreateMicrotransactionModal: FC<
  CreateMicrotransactionModalProps
> = ({ title, hideModal, fetchCards }) => {
  const { createMicrotransaction } = useCreateMicrotransaction({ fetchCards });
  const { t } = useI18n();

  // @ts-expect-error: TODO: remove once typescript will be added SiteSettingsContext
  const [siteSettings] = useContext(SiteSettingsContext);
  const { otherSettings = {} } = siteSettings;
  const { isMinDateCardCheckDisabled } = otherSettings;

  const onSubmit = useCallback(
    async (data: CardData) => {
      await createMicrotransaction(data);
      hideModal();
    },
    [createMicrotransaction, hideModal]
  );

  const formComponents = useMemo(
    () => [
      {
        type: FORM_COMPONENTS_TYPES.FORM_ROW,
        label: 'web.balance.verification.card',
        fields: [
          {
            type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
            name: 'cardNumber',
            mask: '9999 9999 9999 9999',
            placeholder: 'XXXX - XXXX - XXXX - XXXX',
            validationTypes: [
              {
                type: FORM_VALIDATION_TYPES.CREDIT_CARD_NUMBER_VALIDATOR,
                parameters: ['panKeeper.card.validator.cardNumber']
              },
              FORM_VALIDATION_TYPES.REQUIRED
            ]
          },
          {
            type: FORM_COMPONENTS_TYPES.CARD_EXPIRATION_DATE,
            name: 'expiryDate',
            isMinDateCardCheckDisabled,
            placeholder: t('web.balance.verification.mmyy'),
            noErrorMsg: true,
            validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
            classNames: {
              datePickerWrapperClassName: styles.shortFieldWrapper
            }
          },
          {
            type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
            name: 'cvv',
            mask: '999',
            maskChar: '',
            label: t('web.balance.verification.cvv'),
            placeholder: t('web.balance.verification.cvv'),
            postInputLabel: true,
            noErrorMsg: true,
            validationTypes: [
              FORM_VALIDATION_TYPES.REQUIRED,
              {
                type: FORM_VALIDATION_TYPES.MIN_LENGTH_VALIDATOR,
                parameters: [3]
              }
            ],
            classNames: {
              labelClassName: styles.cvvLabelClassName,
              containerClassName: styles.shortFieldWrapper,
              wrapperClassName: styles.shortFieldWrapper,
              inputClassName: styles.inputCVV
            }
          }
        ],
        classNames: {
          wrapperClassName: styles.fieldWrapperS,
          containerClassName: styles.rowContainer,
          labelClassName: styles.labelClassName
        }
      },
      {
        type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
        label: 'web.balance.verification.cardname',
        name: 'description',
        placeholder: 'web.balance.verification.cardidentify',
        hint: t('web.balance.verification.cardsymbols'),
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
        type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
        value: 'web.balance.verification.add_card',
        classNames: {
          className: `${styles.submitButton}`
        }
      }
    ],
    [isMinDateCardCheckDisabled, t]
  );

  return (
    <PaymentFormModal title={title} hideModal={hideModal}>
      <Box direction="column" className={styles.content}>
        <AText>{t('web.balance.verification.emptycardstext')}</AText>
        <FormBuilder
          wrapperClassName={styles.modalFormWrapper}
          components={formComponents}
          onSubmit={onSubmit}
        />
      </Box>
    </PaymentFormModal>
  );
};
