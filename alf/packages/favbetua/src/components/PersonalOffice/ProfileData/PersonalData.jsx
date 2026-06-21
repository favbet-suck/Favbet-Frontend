import { AText, Box } from '@alf/uikit';
import { PhoneAndEmailVerification } from '@namespace/account';
import { useGeneralRoutes } from '@namespace/cms';
import { useReferenceStore, useUserSettings } from '@namespace/common';
import { FORM_VALIDATION_TYPES } from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import {
  EMAIL_FORMAT_VALIDATOR,
  emailFormatValidator
} from '../../../validators/checkEmail';

import styles from './index.module.css';

const PersonalData = () => {
  const { t } = useI18n();
  const { push } = useHistory();
  const referencePhoneCodes = useReferenceStore('phoneCodes');
  const { changePhoneNumber } = useGeneralRoutes();
  const { enableEmailUpdate = false } = useUserSettings();

  const uaPhoneCode = referencePhoneCodes.find((i) => i.iso1Code === 'UA');
  const emailUpdateProps = enableEmailUpdate
    ? {
        gradualMigrationToJSX: true,
        validationMap: { EMAIL_FORMAT_VALIDATOR: emailFormatValidator },
        emailFormProps: {
          validationTypes: [
            FORM_VALIDATION_TYPES.REQUIRED,
            EMAIL_FORMAT_VALIDATOR
          ]
        }
      }
    : {};

  return (
    <Box className={styles.personalData} top="l" direction="column">
      <Box className={styles.personalDataTitle}>
        <AText data-role="personal-data-title" breed="B">
          {t('personalOffice.profile.data.title')}
        </AText>
      </Box>

      <PhoneAndEmailVerification
        isDisplayVerificationEmailButton={false}
        classNames={{ formWrapperClassName: styles.verificationFields }}
        hasTurnOffPhoneVerification={true}
        resetOnNotAllowedPhoneCode={true}
        defaultPhoneCode="380"
        editButtonProps={{
          intent: 'primary',
          value: 'phoneverification.phone.button.verify'
        }}
        verifiedPhoneEditButton={{
          value: 'phoneVerification.phone.button.edit',
          onClick: () => push(changePhoneNumber)
        }}
        disableEditVerifiedPhone={true}
        showVerifyButtonTillVerifiedStatus={true}
        enablePreSaveOnPureVerification={true}
        enableStrictCodeChange={true}
        regPhoneProps={{
          formProps: {
            defaultCountryCode: 'UA'
          },
          phoneCodes: uaPhoneCode ? [uaPhoneCode] : undefined,
          preventCodeChange: true
        }}
        {...emailUpdateProps}
      />
    </Box>
  );
};

export default PersonalData;
