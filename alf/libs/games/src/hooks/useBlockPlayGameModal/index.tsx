import { useCallback, useMemo, useState } from 'react';
import { DOCUMENT_STATUSES, useStatuses } from '@namespace/account';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import {
  useIsLoggedIn,
  useUserOptions,
  useUserStore
} from '@namespace/user/src/store';
import { BlockGamePlayModal } from '../../common/BlockGameModal';
import {
  BlockGameModalAdditionalProps,
  BlockGameModalButtonConfig,
  BlockGamePlayModalContentType,
  BlockGamePlayModalOtherSettingsType,
  CheckIfAvailableToPlayRealAndHandleBlockerModalType,
  VerificationStatusesUnion
} from '../../types';

const blockingStatusConfigMap: Record<
  VerificationStatusesUnion,
  {
    iconName: string;
    message: string;
    buttonText: string;
    showPlayDemoButton?: boolean;
  }
> = {
  NOT_VERIFIED: {
    iconName: 'general/personal_data',
    message: 'casino.unavailablegame.title.notVerified',
    buttonText: 'casino.unavailablegame.verify.button'
  },
  PENDING: {
    iconName: 'general/success',
    message: 'casino.unavailablegame.title.passportInVerification',
    buttonText: 'casino.unavailablegame.proceed.button',
    showPlayDemoButton: true
  },
  ADDITIONAL_DOCUMENT_REQUIRED_NOT_OTHER: {
    iconName: 'general/video-crash',
    message: 'casino.unavailablegame.title.additionalInformationUpload',
    buttonText:
      'casino.unavailablegame.title.additionalInformationUpload.button'
  },
  ADDITIONAL_DOCUMENT_REQUIRED_OTHER: {
    iconName: 'general/email',
    message: 'casino.unavailablegame.title.additionalInfoOther',
    buttonText: 'casino.unavailablegame.title.additionalInfoOther.button'
  }
};

export const useBlockPlayGameModal = () => {
  const isLoggedIn = useIsLoggedIn();
  const { push } = useHistory();
  const { t } = useI18n();
  const [modalContent, setModalContent] =
    useState<BlockGamePlayModalContentType | null>(null);
  const [additionalProps, setAdditionalProps] =
    useState<BlockGameModalAdditionalProps | null>(null);
  const {
    isGameLaunchPopupBlocker = false,
    casinoVerificationPopups
  }: BlockGamePlayModalOtherSettingsType = useOtherSettings();
  const casinoVerificationPopupsWebConfig = casinoVerificationPopups?.web;
  const { documentStatusFormatStatus, isAdditionalInfoRequested } = useStatuses(
    {
      isOtherSensitive: true
    }
  );
  const email = useUserStore('email');

  const {
    additionalInfoRequestedNoEmail = false,
    uploadAdditionalInfoDocTypes,
    additionalInfoRequested
  } = useUserOptions([
    'additionalInfoRequestedNoEmail',
    'uploadAdditionalInfoDocTypes',
    'additionalInfoRequested'
  ]);

  const blockingStatus = useMemo<VerificationStatusesUnion | undefined>(() => {
    if (
      documentStatusFormatStatus ===
        DOCUMENT_STATUSES.ADDITIONAL_DOCUMENT_REQUIRED_NOT_OTHER ||
      documentStatusFormatStatus ===
        DOCUMENT_STATUSES.ADDITIONAL_DOCUMENT_REQUIRED_OTHER
    ) {
      const additionalInfo = isAdditionalInfoRequested
        ? additionalInfoRequested
        : uploadAdditionalInfoDocTypes;
      return additionalInfo?.length
        ? DOCUMENT_STATUSES.ADDITIONAL_DOCUMENT_REQUIRED_NOT_OTHER
        : DOCUMENT_STATUSES.ADDITIONAL_DOCUMENT_REQUIRED_OTHER;
    }
    return [
      DOCUMENT_STATUSES.NOT_VERIFIED,
      DOCUMENT_STATUSES.PENDING,
      DOCUMENT_STATUSES.ADDITIONAL_DOCUMENT_REQUIRED_NOT_OTHER,
      DOCUMENT_STATUSES.ADDITIONAL_DOCUMENT_REQUIRED_OTHER
    ].includes(documentStatusFormatStatus)
      ? documentStatusFormatStatus
      : undefined;
  }, [
    documentStatusFormatStatus,
    isAdditionalInfoRequested,
    additionalInfoRequested,
    uploadAdditionalInfoDocTypes
  ]);

  const resetModal = useCallback(() => {
    setModalContent(null);
    setAdditionalProps(null);
  }, []);

  const checkIfAvailableToPlayRealAndHandleBlockerModal =
    useCallback<CheckIfAvailableToPlayRealAndHandleBlockerModalType>(
      (additionalPropsArg) => {
        if (
          isLoggedIn &&
          isGameLaunchPopupBlocker &&
          blockingStatus &&
          casinoVerificationPopupsWebConfig
        ) {
          const button: BlockGameModalButtonConfig = {
            onClick: () => {
              if (casinoVerificationPopupsWebConfig[blockingStatus]) {
                push(casinoVerificationPopupsWebConfig[blockingStatus]);
                resetModal();
              } else {
                resetModal();
              }
            },
            text: blockingStatusConfigMap[blockingStatus].buttonText
          };
          const message =
            blockingStatus === 'ADDITIONAL_DOCUMENT_REQUIRED_OTHER'
              ? t(
                  additionalInfoRequestedNoEmail
                    ? 'web.personaloffice.additionaldocs.info.manual.noemail'
                    : blockingStatusConfigMap[blockingStatus].message,
                  [email]
                )
              : blockingStatusConfigMap[blockingStatus].message;

          setModalContent({
            iconName: blockingStatusConfigMap[blockingStatus].iconName,
            message,
            button,
            showPlayDemoButton:
              blockingStatusConfigMap[blockingStatus]?.showPlayDemoButton
          });
          setAdditionalProps(additionalPropsArg);

          return { isAvailablePlayReal: false };
        }
        return { isAvailablePlayReal: true };
      },
      [
        isLoggedIn,
        isGameLaunchPopupBlocker,
        blockingStatus,
        casinoVerificationPopupsWebConfig,
        t,
        email,
        push,
        resetModal
      ]
    );

  const isOpen = !!modalContent;

  const BlockGameModalNode = useMemo(
    () =>
      modalContent && additionalProps ? (
        <BlockGamePlayModal
          modalContent={modalContent}
          closeModal={resetModal}
          {...additionalProps}
        />
      ) : null,
    [modalContent, additionalProps, resetModal]
  );

  return {
    BlockGameModalNode,
    checkIfAvailableToPlayRealAndHandleBlockerModal,
    isOpen,
    isVerifiedUser: !blockingStatus
  };
};
