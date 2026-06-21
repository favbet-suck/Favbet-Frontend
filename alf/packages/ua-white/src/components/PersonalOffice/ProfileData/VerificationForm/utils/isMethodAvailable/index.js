import {
  PHOTO_VERIFICATION_METHOD,
  VIDEO_VERIFICATION_METHOD
} from '../../constants';

export const isMethodAvailable =
  ({ availableMethods }) =>
  ({ value }) =>
    value === VIDEO_VERIFICATION_METHOD
      ? availableMethods.includes(PHOTO_VERIFICATION_METHOD)
      : availableMethods.includes(value);
