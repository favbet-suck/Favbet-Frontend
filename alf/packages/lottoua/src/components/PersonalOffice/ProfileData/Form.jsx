import { PhoneAndEmailVerification } from '@namespace/account';
import { FORM_COMPONENTS_TYPES, FormBuilder } from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { MAX_DATE_OFFSET, MIN_DATE_OFFSET } from '@namespace/user';
import { useUserStore } from '@namespace/user/src/store';

import styles from './index.module.css';

const Form = () => {
  const { f } = useI18n();
  const DATE_FORMATS_TYPES = f.getFormats();
  const { title, dateOfBirth, birthday, email } = useUserStore([
    'title',
    'dateOfBirth',
    'birthday',
    'email'
  ]);

  const defaultValues = {
    userCountry: '',
    sex: title || '',
    birthday: f
      .getDateTime({
        date: (birthday || dateOfBirth).replace('Z', ''), // UA-4963
        fromUTC: false,
        withTZ: false
      })
      .toFormat(DATE_FORMATS_TYPES.CLIENT_API),
    email
  };

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.USER_COUNTRY_FIELD,
      name: 'userCountry',
      label: 'personalOffice.profile.data.country',
      classNames: {
        className: styles.fieldWrap
      },
      disabled: true
    },
    {
      type: FORM_COMPONENTS_TYPES.REG_DATE_PICKER,
      name: 'birthday',
      label: 'personalOffice.profile.data.birthday',
      classNames: {
        wrapperClassName: styles.fieldWrap
      },
      disabled: true,
      'data-role': 'profile-data-date-picker'
    },
    {
      type: FORM_COMPONENTS_TYPES.RADIO_GROUP,
      name: 'sex',
      disabled: true,
      elements: [
        {
          label: 'personalOffice.profile.data.male',
          value: 'mr'
        },
        {
          label: 'personalOffice.profile.data.female',
          value: 'ms'
        }
      ],
      classNames: {
        wrapperClassName: styles.radioGroup
      },
      'data-role': 'profile-data-sex'
    }
  ];

  const minDateOffset = MIN_DATE_OFFSET;
  const maxDateOffset = MAX_DATE_OFFSET;

  return (
    <>
      <PhoneAndEmailVerification
        classNames={{ formWrapperClassName: styles.verificationFields }}
      />
      <FormBuilder
        components={componentsList}
        formConfig={{ defaultValues }}
        formProps={{ minDateOffset, maxDateOffset }}
      />
    </>
  );
};

export default Form;
