import { useEffect } from 'react';
import { FORM_ERRORS_TYPES } from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { UseTrackForTermsFieldsParams } from './types';

export const useTrackForTermsFields = ({
  watch,
  setFormErrors: setFormErrorsL,
  setError
}: UseTrackForTermsFieldsParams): void => {
  const { t } = useI18n();

  const confirmAge21 = watch('confirmAge21');
  const confirmRulesAgreements = watch('confirmRulesAgreements');
  const confirmProcessingPersonalData = watch('confirmProcessingPersonalData');
  const receiveNotifications = watch('receiveNotifications');

  useEffect(() => {
    const isAllFieldsSelected = !(
      confirmAge21 &&
      confirmRulesAgreements &&
      confirmProcessingPersonalData &&
      receiveNotifications
    );

    if (isAllFieldsSelected) {
      setFormErrorsL({
        errors: [
          {
            key: FORM_ERRORS_TYPES.GLOBAL_ERROR,
            error: true,
            message: t('validators.requiredValidator.mandatoryProof')
          }
        ],
        setError
      });
    }
  }, [
    confirmAge21,
    confirmProcessingPersonalData,
    confirmRulesAgreements,
    receiveNotifications,
    setError,
    setFormErrorsL,
    t
  ]);
};
