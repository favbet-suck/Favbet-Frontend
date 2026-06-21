import {
  DatePickerField,
  EmailInputField,
  FORM_VALIDATION_TYPES,
  InputField,
  RegCountrySelect
} from '@namespace/forms';

import styles from './index.module.css';

export const OPENBANKING_DEFAULT_VALUES = {
  iban: '',
  firstName: '',
  lastName: '',
  dateOfBirth: '',
  email: '',
  bic: '',
  bankName: ''
};

export const renderOpenbankingFields = ({ currency, f }) => {
  return (
    <>
      <InputField
        name="iban"
        key={`iban-${currency}`}
        label="web.withdraw.openbanking.form.iban.label"
        placeholder="web.withdraw.openbanking.form.iban.placeholder"
        transformValue={(value) => value.replaceAll(' ', '')}
        autoComplete="off"
        size="m"
        validationTypes={[
          FORM_VALIDATION_TYPES.REQUIRED,
          {
            type: FORM_VALIDATION_TYPES.MIN_LENGTH_VALIDATOR,
            parameters: [15]
          },
          {
            type: FORM_VALIDATION_TYPES.MAX_LENGTH_VALIDATOR,
            parameters: [34]
          }
        ]}
      />
      <InputField
        name="firstName"
        key={`firstName-${currency}`}
        label="web.withdraw.openbanking.form.firstName.label"
        placeholder="web.withdraw.openbanking.form.firstName.placeholder"
        autoComplete="off"
        size="m"
        validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
      />
      <InputField
        name="lastName"
        key={`lastName-${currency}`}
        label="web.withdraw.openbanking.form.lastName.label"
        placeholder="web.withdraw.openbanking.form.lastName.placeholder"
        autoComplete="off"
        size="m"
        validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
      />
      <RegCountrySelect
        name="countryCode"
        key={`countryCode-${currency}`}
        additionSelectStyles={{
          triggerContentClass: styles.triggerContentClass,
          errorBorderClass: styles.errorBorderClass
        }}
        label="web.withdraw.openbanking.form.country.label"
        placeholder="web.withdraw.openbanking.form.country.placeholder"
        autoComplete="off"
        size="m"
        validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
      />
      <DatePickerField
        name="dateOfBirth"
        key={`dateOfBirth-${currency}`}
        timeRange={{
          from: f.getDateTime().minus({ year: 100 }),
          to: f.getDateTime()
        }}
        label="web.withdraw.openbanking.form.dateOfBirth.label"
        placeholder="web.withdraw.openbanking.form.dateOfBirth.placeholder"
        datePickerWrapperClassName={styles.datePickerWrapper}
        autoComplete="off"
        size="m"
        validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
      />
      <EmailInputField
        name="email"
        key={`email-${currency}`}
        label="web.withdraw.openbanking.form.email.label"
        placeholder="web.withdraw.openbanking.form.email.placeholder"
        inputType="email"
        autoComplete="off"
        size="m"
        validationTypes={[
          FORM_VALIDATION_TYPES.REQUIRED,
          FORM_VALIDATION_TYPES.EMAIL
        ]}
      />
      <InputField
        name="bic"
        key={`bic-${currency}`}
        label="web.withdraw.openbanking.form.bic.label"
        placeholder="web.withdraw.openbanking.form.bic.placeholder"
        autoComplete="off"
        size="m"
        validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
      />
      <InputField
        name="bankName"
        key={`bankName-${currency}`}
        label="web.withdraw.openbanking.form.bankName.label"
        placeholder="web.withdraw.openbanking.form.bankName.placeholder"
        autoComplete="off"
        size="m"
        validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
      />
    </>
  );
};
