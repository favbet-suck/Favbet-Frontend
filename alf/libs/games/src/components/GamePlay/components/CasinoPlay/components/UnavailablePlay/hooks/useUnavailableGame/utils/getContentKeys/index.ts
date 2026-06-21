export const getContentKeys = ({
  accountStatuses,
  email,
  uploadAdditionalInfoDocTypes,
  t
}: {
  accountStatuses: {
    isAdditionalInformationRequired?: boolean;
    isPassportInVerification?: boolean;
    [key: string]: unknown;
  };
  email?: string;
  uploadAdditionalInfoDocTypes: string[];
  t: (k: string, params?: unknown) => string;
}) => {
  if (accountStatuses.isAdditionalInformationRequired) {
    return uploadAdditionalInfoDocTypes?.length > 0
      ? {
          title: t('casino.unavailablegame.title.additionalInformationUpload'),
          button: t('casino.unavailableGame.button')
        }
      : {
          title: t('casino.unavailablegame.title.additionalInfoOther', [email])
        };
  }

  if (accountStatuses.isPassportInVerification) {
    return {
      title: t('casino.unavailablegame.title.passportInVerification')
    };
  }

  return {
    title: t('casino.unavailablegame.title.notVerified'),
    button: t('casino.unavailableGame.button')
  };
};
