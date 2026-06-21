import { useCallback, useMemo } from 'react';
import { Box } from '@alf/uikit';
import {
  DOCUMENT_STATUSES,
  useConfirmDocuments,
  useStatuses
} from '@namespace/account';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { FORM_COMPONENTS_TYPES, FormBuilder } from '@namespace/forms';
import { urlWithParams } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { RADIO_GROUP_ELEMENTS } from './constants';

import styles from './index.module.css';

export const AccountVerification = () => {
  const { t } = useI18n();
  const { userVerificationConfig, isShowFSTextForVerification = false } =
    useOtherSettings();
  const { isDesktop } = useDeviceStore();
  const { push } = useHistory();
  const { documentStatusFormatStatus: userStatus } = useStatuses({
    isOtherSensitive: true,
    isRepeatedSensitive: true
  });

  const isRepeatedVerificationRequired =
    userStatus === DOCUMENT_STATUSES.REPEATED_VERIFICATION_REQUIRED;

  const isShowBadge =
    !isRepeatedVerificationRequired && isShowFSTextForVerification;

  const { diiaVerification, profilePage } = useGeneralRoutes();

  const urlSuccess = `${origin}${profilePage}?isRedirectedFromDiia=true`;
  const urlFailure = `${origin}${profilePage}`;

  const {
    fetchMakePhotoFormUrl,
    fetchBankIDFormUrl,
    fetchDiiaFormUrl,
    fetchMakeVideoFormUrl
  } = useConfirmDocuments({
    urlSuccess,
    urlFailure,
    shouldFetchOptions: true
  });

  const handleDiiaVerify = useCallback(async () => {
    const url = await fetchDiiaFormUrl();

    if (url) {
      if (isDesktop) {
        push(urlWithParams(diiaVerification, { qrCodeUrl: url }));
      } else {
        window.location.href = url;
      }
    }
  }, [diiaVerification, fetchDiiaFormUrl, isDesktop, push]);

  const onSubmit = useCallback(({ method }) => {
    if (method === 'diia') {
      return handleDiiaVerify();
    }

    if (method === 'bankId') {
      return onBankIDVerifying();
    }

    if (method === 'photo') {
      return onMakePhotoVerifying();
    }

    if (method === 'video') {
      return handleMakeVideoVerify();
    }

    return null;
  }, []);

  const onMakePhotoVerifying = useCallback(() => {
    fetchMakePhotoFormUrl().then((url) => {
      if (url) {
        window.open(url, '_self');
      }
    });
  }, [fetchMakePhotoFormUrl]);

  const handleMakeVideoVerify = useCallback(async () => {
    const url = await fetchMakeVideoFormUrl();

    if (url) {
      window.location.href = url;
    }
  }, [fetchMakeVideoFormUrl]);

  const onBankIDVerifying = useCallback(async () => {
    const url = await fetchBankIDFormUrl();

    if (url) {
      window.location.href = url;
    }
  }, [fetchBankIDFormUrl]);

  const filteredRadioGroupElements = useMemo(
    () =>
      RADIO_GROUP_ELEMENTS.filter(
        ({ value }) => userVerificationConfig?.[value]
      ),
    [userVerificationConfig]
  );

  const optionsCount = filteredRadioGroupElements.length;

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
        size: 's',
        classNames: {
          labelClassName: styles.label,
          labelTextClassName:
            optionsCount === 1 ? styles.labelTextSingle : styles.labelText, // Need to hide radio label if there is only one item
          radioClassName: optionsCount === 1 ? styles.input : ''
        }
      },
      {
        value: 'web.documents.verification.buttons.submit',
        type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
        intent: 'primary',
        actionType: 'color4',
        size: 'xl',
        ...(isShowBadge && {
          badgeText: t('web.profile.verification.freespinbonus.FSamount')
        }),
        classNames: {
          className: styles.submitButton
        }
      }
    ],
    [filteredRadioGroupElements]
  );

  return (
    <Box direction="column" className={styles.wrapper}>
      <FormBuilder
        wrapperClassName={styles.form}
        components={componentsList}
        formProps={{ dynamicValues }}
        onSubmit={onSubmit}
        isLoading={true}
      />
    </Box>
  );
};
