import {
  FORM_VALIDATION_TYPES,
  InputField,
  RegCountrySelect
} from '@namespace/forms';

import styles from './index.module.css';

export const SEPA_DEFAULT_VALUES = {
  iban: '',
  firstName: '',
  lastName: '',
  countryCode: '',
  city: '',
  address: ''
};

export const renderSepaFields = ({ currency }) => {
  return (
    <>
      <InputField
        name="iban"
        key={`iban-${currency}`}
        label="web.withdraw.sepa.form.iban.label"
        placeholder="web.withdraw.sepa.form.iban.placeholder"
        autoComplete="off"
        transformValue={(value) => value.replaceAll(' ', '')}
        size="m"
        isOnChangeValidation={true}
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
        label="web.withdraw.sepa.form.firstName.label"
        placeholder="web.withdraw.sepa.form.firstName.placeholder"
        autoComplete="off"
        size="m"
        validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
        isOnChangeValidation={true}
      />
      <InputField
        name="lastName"
        key={`lastName-${currency}`}
        label="web.withdraw.sepa.form.lastName.label"
        placeholder="web.withdraw.sepa.form.lastName.placeholder"
        autoComplete="off"
        size="m"
        validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
        isOnChangeValidation={true}
      />
      <RegCountrySelect
        name="countryCode"
        key={`countryCode-${currency}`}
        additionSelectStyles={{
          triggerContentClass: styles.triggerContentClass,
          errorBorderClass: styles.errorBorderClass
        }}
        label="web.withdraw.sepa.form.country.label"
        placeholder="web.withdraw.sepa.form.country.placeholder"
        autoComplete="off"
        size="m"
        validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
      />
      <InputField
        name="city"
        key={`city-${currency}`}
        label="web.withdraw.sepa.form.city.label"
        placeholder="web.withdraw.sepa.form.city.placeholder"
        autoComplete="off"
        size="m"
        validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
        isOnChangeValidation={true}
      />
      <InputField
        name="address"
        key={`address-${currency}`}
        label="web.withdraw.sepa.form.address.label"
        placeholder="web.withdraw.sepa.form.address.placeholder"
        autoComplete="off"
        size="m"
        validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
        isOnChangeValidation={true}
      />
      <InputField
        name="zip"
        key={`zip-${currency}`}
        label="web.withdraw.sepa.form.zip.label"
        placeholder="web.withdraw.sepa.form.zip.placeholder"
        autoComplete="off"
        size="m"
        isOnChangeValidation={true}
        validationTypes={[
          FORM_VALIDATION_TYPES.REQUIRED,
          {
            type: FORM_VALIDATION_TYPES.REGEXP_VALIDATOR,
            parameters: [
              /^(?!-)(?!.*--)[A-Za-z0-9 -]+(?<!-)$/,
              'web.withdraw.sepa.form.zip.validator'
            ]
          }
        ]}
      />
      <InputField
        name="state"
        key={`state-${currency}`}
        label="web.withdraw.sepa.form.state.label"
        placeholder="web.withdraw.sepa.form.state.placeholder"
        autoComplete="off"
        size="m"
        isOnChangeValidation={true}
        validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
      />
    </>
  );
};
