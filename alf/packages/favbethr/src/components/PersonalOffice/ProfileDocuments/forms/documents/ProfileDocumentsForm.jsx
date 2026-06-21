import { useCallback } from 'react';
import { AText, Box, InfoMessage } from '@alf/uikit';
import {
  AccountStatusBar,
  DOCUMENT_STATUSES,
  useConfirmDocuments,
  useStatuses
} from '@namespace/account';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms/src';
import { useReferenceState } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FormBuilder,
  useFormMethods
} from '@namespace/forms';
import { urlWithParams } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { useNavigate } from '@namespace/router';
import { useUserOptions, useUserStore } from '@namespace/user/src/store';
import { useConfirmDocumentsRedirect } from '../../../../../hooks/useConfirmDocumentsRedirect';
import {
  AccountStatusInfoText,
  AdditionalDocuments,
  CheckboxLabel,
  InOffice,
  OrSeparator
} from './components';
import { profileDataComponentsMap } from './constants';

import styles from '../../index.module.css';

const VerificationProgress = ({ image, title, content }) => {
  return (
    <Box
      align="center"
      justify="center"
      direction="column"
      gap="m"
      className={styles.statusContentWrapper}
    >
      <Image name={image} className={styles.statusContentIcon} />
      <Box direction="column" justify="center" align="center">
        <AText breed="BU">{title}</AText>
        <AText>{content}</AText>
      </Box>
    </Box>
  );
};

export const ProfileDocumentsForm = ({ documentNumber }) => {
  useReferenceState();
  const { urlSuccess } = useConfirmDocumentsRedirect();
  const { isFetching: isFetchingConfirmDocuments, fetchFormUrl } =
    useConfirmDocuments({ urlSuccess });

  const { kycaidVerification } = useGeneralRoutes();

  const { kycaidRedirectMode = 'internal' } = useOtherSettings();

  const defaultValues = {
    readingAgreement: false,
    photoAgreement: false
  };
  const { t, f } = useI18n();

  const DATE_FORMATS_TYPES = f.getFormats();

  const formMethods = useFormMethods({ defaultValues });
  const { watch } = formMethods;
  const navigate = useNavigate();

  const readingAgreement = watch('readingAgreement');
  const photoAgreement = watch('photoAgreement');

  const accountStatuses = useStatuses();
  const { isNotVerified, documentStatusFormatStatus } = accountStatuses;
  const isVerified = documentStatusFormatStatus === DOCUMENT_STATUSES.VERIFIED;
  const isPending = documentStatusFormatStatus === DOCUMENT_STATUSES.PENDING;

  const email = useUserStore('email');
  const { uploadAdditionalInfoDocTypes = [], reverificationDueDate = 0 } =
    useUserOptions(['uploadAdditionalInfoDocTypes', 'reverificationDueDate']);

  const endDate = reverificationDueDate
    ? f
        .getDateTime({ date: reverificationDueDate, fromUTC: true })
        .toFormat(DATE_FORMATS_TYPES.dd_MM_yyyy)
    : '';

  const onSubmit = useCallback(
    async (fieldsData) => {
      if (fieldsData.readingAgreement && fieldsData.photoAgreement) {
        const url = await fetchFormUrl(true);

        if (url) {
          if (kycaidRedirectMode === 'internal') {
            navigate(
              urlWithParams(kycaidVerification, {
                kycaidUrl: url
              })
            );
          } else {
            window.location.href = url;
          }
        }
      }
    },
    [fetchFormUrl, navigate, kycaidVerification, kycaidRedirectMode]
  );

  const componentsList = [];

  const isRepeatedVerification =
    accountStatuses.repeatedVerificationRequired &&
    accountStatuses.isPassportVerifiedByRisk;
  const shouldShowVerificationform = isNotVerified || isRepeatedVerification;

  if (shouldShowVerificationform) {
    componentsList.push({
      type: FORM_COMPONENTS_TYPES.CHECKBOX_FIELD,
      name: 'readingAgreement',
      LabelComponent: <CheckboxLabel />,
      size: 'm',
      className: styles.firstCheckboxWrapper
    });

    componentsList.push({
      type: FORM_COMPONENTS_TYPES.CHECKBOX_FIELD,
      name: 'photoAgreement',
      label: 'web.personaloffice.documents.consent.photo',
      size: 'm',
      className: styles.secondCheckboxWrapper
    });

    componentsList.push({
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: documentNumber
        ? 'web.personaloffice.documents.kycaid.button'
        : 'casino.unavailablegame.registration.verify.button',
      intent: 'secondary',
      classNames: {
        className: styles.saveBtn
      },
      disabled: !readingAgreement || !photoAgreement,
      isLoading: isFetchingConfirmDocuments
    });
  }

  return (
    <Box direction="column">
      {isRepeatedVerification && (
        <Box bottom="m" className={styles.infoMessageContainer}>
          <InfoMessage icon="info">
            <AText className={styles.infoText} size="s" color="po_txt_color_3">
              {t('web.personaloffice.documents.info.repeated', [endDate])}
            </AText>
          </InfoMessage>
        </Box>
      )}

      <div className={styles.formWrap}>
        <AccountStatusBar
          statusBarClassName={styles.statusBar}
          status={accountStatuses.documentStatusFormatStatus}
          labelProps={{
            breed: 'B',
            color: 'po_txt_color_1'
          }}
          statuses={accountStatuses}
        />
        <AccountStatusInfoText statuses={accountStatuses} />
      </div>

      {accountStatuses.isAdditionalInformationRequired && (
        <div className={styles.formWrap}>
          <AdditionalDocuments
            documents={uploadAdditionalInfoDocTypes}
            email={email}
          />
        </div>
      )}

      <div>
        <div className={styles.formWrap}>
          <FormBuilder
            components={componentsList}
            componentsMap={profileDataComponentsMap}
            formConfig={{ defaultValues }}
            onSubmit={onSubmit}
            formMethods={formMethods}
          />

          {isNotVerified && <OrSeparator />}

          {isNotVerified && <InOffice />}
          {isPending && (
            <VerificationProgress
              image="general/pending2"
              title={t('content.profile.documents.verification.pending.title')}
              content={t('content.profile.documents.verification.pending.info')}
            />
          )}
          {isVerified && (
            <VerificationProgress
              image="general/personal_data"
              title={t('content.profile.documents.verification.success.title')}
              content={t('content.profile.documents.verification.success.info')}
            />
          )}
        </div>
      </div>
    </Box>
  );
};
