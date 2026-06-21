import { useMemo } from 'react';
import { Box } from '@alf/uikit';
import { FormBuilder, RadioGroup, SubmitButton } from '@namespace/forms';
import { UpdateDiiaMessage } from './components/UpdateDiiaMessage';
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

  if (!filteredRadioGroupElements.length) {
    return null;
  }

  return (
    <Box direction="column" className={styles.wrapper}>
      <UpdateDiiaMessage verificationMethods={filteredRadioGroupElements} />
      <FormBuilder
        wrapperClassName={styles.form}
        formProps={{ dynamicValues }}
        onSubmit={onSubmit}
        isLoading={isFetching}
      >
        <RadioGroup
          name="method"
          elements={filteredRadioGroupElements}
          direction="column"
          size="m"
          classNames={{
            labelClassName: styles.label,
            labelTextClassName: styles.labelText,
            activeLabelClassName: styles.activeLabel
          }}
        />
        <SubmitButton
          value="web.documents.verification.buttons.submit"
          classNames={{ className: styles.submitButton }}
        />
      </FormBuilder>
    </Box>
  );
};
