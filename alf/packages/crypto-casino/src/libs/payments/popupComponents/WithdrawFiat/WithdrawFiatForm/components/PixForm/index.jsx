import {
  DatePickerField,
  FORM_VALIDATION_TYPES,
  InputField,
  RegCountrySelect
} from '@namespace/forms';

import styles from './index.module.css';

export const PIX_DEFAULT_VALUES = {
  cpfNumber: '',
  phoneNumber: '',
  email: '',
  pixKey: '',
  firstName: '',
  lastName: '',
  dateOfBirth: '',
  countryCode: 'BR',
  city: '',
  address: '',
  zip: '',
  state: ''
};

export const renderPixFields = ({ currency, f }) => {
  return (
    <>
      <InputField
        name="cpfNumber"
        key={`cpfNumber-${currency}`}
        label="web.withdraw.pix.form.cpfNumber.label"
        placeholder="web.withdraw.pix.form.cpfNumber.placeholder"
        autoComplete="off"
        size="m"
        validationTypes={[
          FORM_VALIDATION_TYPES.REQUIRED,
          {
            type: FORM_VALIDATION_TYPES.REGEXP_VALIDATOR,
            parameters: [
              /^[0-9]{11}$/,
              'web.withdraw.pix.form.cpfNumber.validator'
            ]
          }
        ]}
        isOnChangeValidation={true}
      />
      <InputField
        name="phoneNumber"
        key={`phoneNumber-${currency}`}
        label="web.withdraw.pix.form.phoneNumber.label"
        placeholder="web.withdraw.pix.form.phoneNumber.placeholder"
        autoComplete="off"
        size="m"
        validationTypes={[
          FORM_VALIDATION_TYPES.REQUIRED,
          {
            type: FORM_VALIDATION_TYPES.REGEXP_VALIDATOR,
            parameters: [
              /^\+55\d{10,11}$/,
              'web.withdraw.pix.form.phoneNumber.validator'
            ]
          }
        ]}
        isOnChangeValidation={true}
      />
      <InputField
        name="email"
        key={`email-${currency}`}
        label="web.withdraw.pix.form.email.label"
        placeholder="web.withdraw.pix.form.email.placeholder"
        autoComplete="off"
        size="m"
        validationTypes={[
          FORM_VALIDATION_TYPES.REQUIRED,
          {
            type: FORM_VALIDATION_TYPES.EMAIL,
            parameters: ['web.withdraw.pix.form.email.validator']
          }
        ]}
        isOnChangeValidation={true}
      />
      <InputField
        name="pixKey"
        key={`pixKey-${currency}`}
        label="web.withdraw.pix.form.pixKey.label"
        placeholder="web.withdraw.pix.form.pixKey.placeholder"
        autoComplete="off"
        size="m"
        validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
        isOnChangeValidation={true}
      />
      <InputField
        name="firstName"
        key={`firstName-${currency}`}
        label="web.withdraw.pix.form.firstName.label"
        placeholder="web.withdraw.pix.form.firstName.placeholder"
        autoComplete="off"
        size="m"
        validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
        isOnChangeValidation={true}
      />
      <InputField
        name="lastName"
        key={`lastName-${currency}`}
        label="web.withdraw.pix.form.lastName.label"
        placeholder="web.withdraw.pix.form.lastName.placeholder"
        autoComplete="off"
        size="m"
        validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
        isOnChangeValidation={true}
      />
      <DatePickerField
        name="dateOfBirth"
        key={`dateOfBirth-${currency}`}
        timeRange={{
          from: f.getDateTime().minus({ year: 100 }),
          to: f.getDateTime()
        }}
        label="web.withdraw.pix.form.dateOfBirth.label"
        placeholder="web.withdraw.pix.form.dateOfBirth.placeholder"
        datePickerWrapperClassName={styles.datePickerWrapper}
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
        label="web.withdraw.pix.form.country.label"
        placeholder="web.withdraw.pix.form.country.placeholder"
        autoComplete="off"
        size="m"
        validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
        isOnChangeValidation={true}
      />
      <InputField
        name="city"
        key={`city-${currency}`}
        label="web.withdraw.pix.form.city.label"
        placeholder="web.withdraw.pix.form.city.placeholder"
        autoComplete="off"
        size="m"
        validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
        isOnChangeValidation={true}
      />
      <InputField
        name="address"
        key={`address-${currency}`}
        label="web.withdraw.pix.form.address.label"
        placeholder="web.withdraw.pix.form.address.placeholder"
        autoComplete="off"
        size="m"
        validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
        isOnChangeValidation={true}
      />
      <InputField
        name="zip"
        key={`zip-${currency}`}
        label="web.withdraw.pix.form.zip.label"
        placeholder="web.withdraw.pix.form.zip.placeholder"
        autoComplete="off"
        size="m"
        validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
        isOnChangeValidation={true}
      />
      <InputField
        name="state"
        key={`state-${currency}`}
        label="web.withdraw.pix.form.state.label"
        placeholder="web.withdraw.pix.form.state.placeholder"
        autoComplete="off"
        size="m"
        validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
        isOnChangeValidation={true}
      />
    </>
  );
};
