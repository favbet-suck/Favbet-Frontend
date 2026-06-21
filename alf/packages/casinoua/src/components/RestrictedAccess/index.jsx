import { DOCUMENT_STATUSES } from '@namespace/account';
import { useSearchParams } from '@namespace/router';
import { SMARTICO_USER_ERROR_CODE } from '@namespace/smartico';
import { useUserOptions } from '@namespace/user/src/store';
import { NotAllowedPlayInfo } from '../../libs/games';
import { RESTRICTED_ACCESS_COMPONENTS } from '../../libs/games/constants';

const RestrictedAccess = () => {
  const { sErrorCode: smarticoErrorCode } = useSearchParams();
  const { uploadAdditionalInfoDocTypes } = useUserOptions([
    'uploadAdditionalInfoDocTypes'
  ]);

  const additionalDocumentRequired = uploadAdditionalInfoDocTypes.length
    ? DOCUMENT_STATUSES.ADDITIONAL_DOCUMENT_REQUIRED_NOT_OTHER
    : DOCUMENT_STATUSES.ADDITIONAL_DOCUMENT_REQUIRED_OTHER;

  const errorCodeToErrorType = {
    [SMARTICO_USER_ERROR_CODE.NOT_VERIFIED]:
      RESTRICTED_ACCESS_COMPONENTS.NOT_VERIFIED,
    [SMARTICO_USER_ERROR_CODE.PASSPORT_IN_VERIFICATION]:
      RESTRICTED_ACCESS_COMPONENTS.PASSPORT_IN_VERIFICATION,
    [SMARTICO_USER_ERROR_CODE.ADDITIONAL_DOCUMENT_REQUIRED]:
      additionalDocumentRequired,
    [SMARTICO_USER_ERROR_CODE.LUDOMAN]: RESTRICTED_ACCESS_COMPONENTS.LUDOMAN,

    [SMARTICO_USER_ERROR_CODE.WITH_LIMIT_GAME_ACTIVITY]:
      RESTRICTED_ACCESS_COMPONENTS.BLOCKED_BY_GAME_ACTIVITY_LIMIT,
    [SMARTICO_USER_ERROR_CODE.BONUS_HUNTERS]:
      RESTRICTED_ACCESS_COMPONENTS.BONUS_HUNTER,
    [SMARTICO_USER_ERROR_CODE.SELF_EXCLUDED]:
      RESTRICTED_ACCESS_COMPONENTS.BLOCKED_BY_EXCLUSION,
    [SMARTICO_USER_ERROR_CODE.WITH_LIMIT_MAX_LOSS]:
      RESTRICTED_ACCESS_COMPONENTS.BLOCKED_BY_MAX_LOSS_LIMIT
  };

  return (
    <NotAllowedPlayInfo
      componentViewType={errorCodeToErrorType[smarticoErrorCode]}
    />
  );
};

export default RestrictedAccess;
