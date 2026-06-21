import {
  ADDITIONAL_INFO_DOC_TYPE_OTHER_NO_EMAIL_CODE,
  DOCUMENT_STATUSES
} from '@namespace/account';

export const VERIFICATION_STATUS_TEXT = {
  [DOCUMENT_STATUSES.REPEATED_VERIFICATION_REQUIRED]: {
    title: 'web.profile.verification.status.verified',
    subTitle: 'web.personaloffice.documents.status.repeated',
    additionalInfo: 'web.personaloffice.documents.info.repeated',
    button: '',
    icon: {
      color: '',
      name: 'icons/general/state/verification',
      fill: null
    }
  },
  [DOCUMENT_STATUSES.NOT_VERIFIED]: {
    title: 'web.profile.verification.info.title',
    heading: 'web.profile.verification.info.body',
    additionalInfo: '',
    icon: {
      color: 'state_error',
      name: 'icons/general/state/id',
      fill: ''
    }
  },
  [DOCUMENT_STATUSES.PENDING]: {
    title: 'web.profile.pending.info.title',
    subTitle: '',
    button: '',
    additionalInfo: '',
    icon: {
      color: '',
      name: 'icons/general/state/clock',
      fill: null
    }
  },
  [DOCUMENT_STATUSES.ADDITIONAL_DOCUMENT_REQUIRED_NOT_OTHER]: {
    title: 'web.profile.additional.info.title',
    subTitle: 'web.profile.additional.info.body',
    additionalInfo: '',
    icon: {
      color: 'state_error',
      name: 'icons/general/state/in-process',
      fill: ''
    }
  },
  [DOCUMENT_STATUSES.ADDITIONAL_DOCUMENT_REQUIRED_OTHER]: {
    title: 'web.profile.additional.info.title',
    subTitle: 'web.profile.additionalother.info.body',
    button: '',
    additionalInfo: '',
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
    additionalInfo: '',
    icon: {
      color: '',
      name: 'icons/general/state/success',
      fill: null
    }
  }
};

export const VERIFICATION_STATUS_ADDITIONAL_INFO_BY_CODE = {
  [ADDITIONAL_INFO_DOC_TYPE_OTHER_NO_EMAIL_CODE]: {
    title: 'web.profile.additional.info.title',
    subTitle:
      'web.personaloffice.documents.additionalInformation.other.noemail1',
    subTitle2:
      'web.personaloffice.documents.additionalInformation.other.noemail2',
    additionalInfo: '',
    button: '',
    icon: {
      color: 'state_info',
      name: 'icons/general/state/in-process',
      fill: ''
    }
  }
};
