import { DOCUMENT_STATUSES } from '@namespace/account';

export const VERIFICATION_STATUS_TEXT = {
  [DOCUMENT_STATUSES.NOT_VERIFIED]: {
    title: 'web.profile.verification.info.title',
    subTitle: 'web.profile.verification.info.body',
    button: 'web.profile.verification.info.button',
    icon: {
      color: 'state_error',
      name: 'icons/general/state/id',
      fill: ''
    }
  },
  [DOCUMENT_STATUSES.PENDING]: {
    title: 'web.profile.pending.info.title',
    subTitle: 'web.profile.status.inverification.description',
    button: '',
    icon: {
      color: '',
      name: 'icons/general/state/verification',
      fill: null
    }
  },
  [DOCUMENT_STATUSES.ADDITIONAL_DOCUMENT_REQUIRED_NOT_OTHER]: {
    title: 'web.profile.additional.info.title',
    subTitle: 'web.profile.additional.info.body',
    button: 'web.profile.additional.info.button',
    icon: {
      color: 'state_error',
      name: 'icons/general/state/id',
      fill: ''
    }
  },
  [DOCUMENT_STATUSES.ADDITIONAL_DOCUMENT_REQUIRED_OTHER]: {
    title: 'web.profile.additional.info.title',
    subTitle: 'web.profile.additionalother.info.body',
    button: '',
    icon: {
      color: 'state_info',
      name: 'icons/general/state/in-process',
      fill: ''
    }
  },
  [DOCUMENT_STATUSES.VERIFIED]: {
    title: 'web.profile.verification.status.verified',
    subTitle: '',
    button: '',
    icon: {
      color: '',
      name: 'icons/general/state/success2',
      fill: null
    }
  }
};
