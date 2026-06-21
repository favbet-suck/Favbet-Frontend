import { useMemo } from 'react';
import { Box } from '@alf/uikit';
import { FORM_COMPONENTS_TYPES, FormBuilder } from '@namespace/forms';
import { useVerificationForm } from './hooks/useVerificationForm';

import styles from './index.module.css';

export const VerificationForm = () => {
  const { isFetching, filteredRadioGroupElements, onSubmit } =
    useVerificationForm();

  const dynamicValues = useMemo(
    () => ({
      method: filteredRadioGroupElements?.[0]?.value
    }),
    [filteredRadioGroupElements]
  );

  const componentsList = useMemo(
    () => [
      {
        type: FORM_COMPONENTS_TYPES.RADIO_GROUP,
        name: 'method',
        elements: filteredRadioGroupElements,
        direction: 'column',
        size: 'm',
        classNames: {
          labelClassName: styles.label,
          labelTextClassName: styles.labelText,
          activeLabelClassName: styles.activeLabel
        }
      },
      {
        value: 'web.documents.verification.buttons.submit',
        type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
        classNames: {
          className: styles.submitButton
        }
      }
    ],
    [filteredRadioGroupElements]
  );

  if (!filteredRadioGroupElements.length) {
    return null;
  }

  return (
    <Box direction="column" className={styles.wrapper}>
      <FormBuilder
        wrapperClassName={styles.form}
        components={componentsList}
        formProps={{ dynamicValues }}
        onSubmit={onSubmit}
        isLoading={isFetching}
      />
    </Box>
  );
};
