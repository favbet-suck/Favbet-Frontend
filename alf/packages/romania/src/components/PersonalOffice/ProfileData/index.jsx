import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Box, Overlay } from '@alf/uikit';
import {
  PersonalOfficeWrapper,
  PhoneAndEmailVerification,
  useStatuses
} from '@namespace/account';
import { CommonLoader } from '@namespace/common';
import {
  FORM_VALIDATION_TYPES,
  FormBuilder,
  useFormMethods
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import {
  NOTIFICATION_TYPES,
  notificationsActions,
  useNotifications
} from '@namespace/notifications';
import {
  useAccountStatuses,
  userActions,
  useUserOptions,
  useUserStore
} from '@namespace/user/src/store';
import { pepAttributes } from '../../Register/steps/PersonalInfo/InfoForm/constants';
import { FormHeader } from './components/FormHeader';
import useProfileFormFields from './hooks/useProfileFormFields';
import { Verification } from './Verification';

import styles from './index.module.css';

const { FETCH_USER_DATA, CHANGE_USER } = userActions;
const { removeNotification } = notificationsActions;

const phoneValidator = {
  type: FORM_VALIDATION_TYPES.MIN_LENGTH_AND_CHECKPHONE_VALIDATOR,
  parameters: [3, 'validators.requiredValidator', (v) => v.number]
};

const ProfileData = () => {
  const { successNotification, errorNotification } = useNotifications();
  const { t } = useI18n();
  const [isFetching, setIsFetching] = useState(false);

  const { id, firstName, lastName, middleName, email } = useUserStore([
    'id',
    'firstName',
    'lastName',
    'middleName',
    'email'
  ]);
  const {
    uploadAdditionalInfoDocTypes = [],
    reverificationDueDate = 0,
    pepGround: currentPepGround = {}
  } = useUserOptions([
    'uploadAdditionalInfoDocTypes',
    'reverificationDueDate',
    'pepGround'
  ]);
  const { pepGroundNumber = '', pepPosition: pepGroundPosition = '' } =
    currentPepGround || {};

  const pepOptions = useMemo(
    () =>
      pepAttributes.map((attribute) => ({
        name: t(`personalOffice.profile.data.pepAttribute.${attribute}`),
        value: attribute
      })),
    [t]
  );
  const { isPep } = useAccountStatuses();

  const defaultValues = {
    pep: isPep,
    pepGround: pepGroundNumber,
    pepPosition: pepGroundPosition
  };

  const methods = useFormMethods({ defaultValues });
  const { watch } = methods;
  const watchPep = watch('pep');
  const pepGroundValue = watch('pepGround');
  const pepPositionValue = watch('pepPosition');

  const componentsList = useProfileFormFields({
    isCurrentPepChecked: watchPep,
    isFetching,
    isInitPepChecked: isPep,
    pepOptions,
    pepGroundValue,
    pepPositionValue
  });

  const { documentStatusFormatStatus } = useStatuses();
  const documentStatusFormatStatusRef = useRef(documentStatusFormatStatus);

  useEffect(() => {
    if (documentStatusFormatStatusRef.current !== documentStatusFormatStatus) {
      removeNotification(NOTIFICATION_TYPES.DOCUMENTS_UPLOADED);
    }
  }, [documentStatusFormatStatus]);

  const submit = useCallback(
    async ({ pep, pepGround, pepPosition }) => {
      setIsFetching(true);

      try {
        const dataInfo = {
          id,
          statuses: pep ? ['PEP'] : [],
          pep_ground: pepGround,
          pep_position: pepPosition
        };

        await CHANGE_USER(dataInfo);

        successNotification(t('profile.data.profileSaved'));
        FETCH_USER_DATA();
      } catch ({ errorCode }) {
        errorNotification(t(`accountingMessages.${errorCode}`));
      }

      setIsFetching(false);
    },
    [id, successNotification, t, errorNotification]
  );

  return (
    <Box component={PersonalOfficeWrapper} direction="column">
      {isFetching && (
        <Overlay>
          <CommonLoader />
        </Overlay>
      )}

      <Box className={styles.form} direction="column">
        <Verification
          email={email}
          firstName={firstName}
          lastName={lastName}
          middleName={middleName}
          additionalInfoDocTypesToUpload={uploadAdditionalInfoDocTypes}
          reverificationDueDate={reverificationDueDate}
        />

        <FormHeader headerKey="personaloffice.documents.personaldata.header" />

        <PhoneAndEmailVerification
          classNames={{ formWrapperClassName: styles.verificationFields }}
          minNumberLength={3}
          phoneValidator={phoneValidator}
          regPhoneProps={{
            preventCodeChange: true,
            defaultCountry: 'RO'
          }}
        />

        <FormHeader headerKey="web.profiledocuments.pep.title" />

        <FormBuilder
          components={componentsList}
          formConfig={{ defaultValues }}
          formMethods={methods}
          onSubmit={submit}
          formProps={{}}
        />
      </Box>
    </Box>
  );
};

export default ProfileData;
