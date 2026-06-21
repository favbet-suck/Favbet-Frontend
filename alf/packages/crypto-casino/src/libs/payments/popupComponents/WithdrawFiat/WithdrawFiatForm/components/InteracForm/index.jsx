import {
  EmailInputField,
  FORM_VALIDATION_TYPES,
  InputField,
  RegCountrySelect
} from '@namespace/forms';

import styles from './index.module.css';

export const INTERAC_DEFAULT_VALUES = {
  email: '',
  firstName: '',
  lastName: '',
  countryCode: ''
};

export const renderInteracFields = ({ currency }) => {
  return (
    <>
      <EmailInputField
        name="email"
        key={`email-${currency}`}
        label="web.withdraw.interac.form.email.label"
        placeholder="web.withdraw.interac.form.email.placeholder"
        inputType="email"
        autoComplete="off"
        size="m"
        validationTypes={[
          FORM_VALIDATION_TYPES.REQUIRED,
          FORM_VALIDATION_TYPES.EMAIL
        ]}
      />
      <RegCountrySelect
        name="countryCode"
        key={`countryCode-${currency}`}
        additionSelectStyles={{
          triggerContentClass: styles.triggerContentClass,
          errorBorderClass: styles.errorBorderClass
        }}
        label="web.withdraw.interac.form.country.label"
        placeholder="web.withdraw.interac.form.country.placeholder"
        autoComplete="off"
        size="m"
        validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
      />
      <InputField
        name="firstName"
        key={`firstName-${currency}`}
        label="web.withdraw.interac.form.firstName.label"
        placeholder="web.withdraw.interac.form.firstName.placeholder"
        autoComplete="off"
        size="m"
        validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
      />
      <InputField
        name="lastName"
        key={`lastName-${currency}`}
        label="web.withdraw.interac.form.lastName.label"
        placeholder="web.withdraw.interac.form.lastName.placeholder"
        autoComplete="off"
        size="m"
        validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
      />
    </>
  );
};
