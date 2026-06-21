import { AText, Box } from '@alf/uikit';
import { PhoneAndEmailVerification } from '@namespace/account';
import { useGeneralRoutes } from '@namespace/cms';
import { useReferenceStore } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';

import styles from './index.module.css';

const PersonalData = ({ isVerifiedUser }) => {
  const { t } = useI18n();
  const { push } = useHistory();
  const referencePhoneCodes = useReferenceStore('phoneCodes');
  const { changePhoneNumber } = useGeneralRoutes();

  const uaPhoneCode = referencePhoneCodes.find((i) => i.iso1Code === 'UA');

  return (
    <Box
      className={styles.personalData}
      {...(!isVerifiedUser ? { top: 'l' } : {})}
      direction="column"
    >
      <Box className={styles.personalDataTitle}>
        <AText breed="B">{t('personalOffice.profile.data.title')}</AText>
      </Box>

      <PhoneAndEmailVerification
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
      />
    </Box>
  );
};

export default PersonalData;
