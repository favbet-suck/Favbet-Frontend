import {
  BANK_ID_VERIFICATION_METHOD,
  PHOTO_VERIFICATION_METHOD,
  VIDEO_VERIFICATION_METHOD
} from '../../constants';

export const isMethodVisible = (options) => (method) => {
  switch (method.value) {
    case BANK_ID_VERIFICATION_METHOD: {
      return options.showBankIDForm;
    }

    case PHOTO_VERIFICATION_METHOD: {
      return !options.showVideoVerification;
    }

    case VIDEO_VERIFICATION_METHOD: {
      return options.showVideoVerification;
    }

    default:
      return true;
  }
};
