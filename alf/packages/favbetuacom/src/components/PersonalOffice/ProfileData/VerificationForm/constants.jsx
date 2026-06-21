import { VerificationFormLabel } from '../VerificationFormLabel';

export const VIDEO_VERIFICATION_METHOD = 'video';
export const PHOTO_VERIFICATION_METHOD = 'make_photo';
export const BANK_ID_VERIFICATION_METHOD = 'bank_id';

export const VERIFICATION_METHODS = [
  BANK_ID_VERIFICATION_METHOD,
  PHOTO_VERIFICATION_METHOD,
  VIDEO_VERIFICATION_METHOD
];

export const RADIO_GROUP_ELEMENTS = [
  {
    value: BANK_ID_VERIFICATION_METHOD,
    label: (
      <VerificationFormLabel
        text="web.documents.verification.bankid.option_label"
        image="general/pb-mono-logo"
      />
    )
  },
  {
    value: PHOTO_VERIFICATION_METHOD,
    label: (
      <VerificationFormLabel
        text="web.documents.verification.photo.option_label"
        image="general/photo"
        color="sm_accent_color_1"
      />
    )
  },
  {
    value: VIDEO_VERIFICATION_METHOD,
    label: (
      <VerificationFormLabel
        text="web.documents.verification.videoverification.option_label"
        image="general/video_camera"
      />
    )
  }
];
