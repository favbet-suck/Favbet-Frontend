import {
  ADDITIONAL_INFO_DOC_TYPE_OTHER_NO_EMAIL_CODE,
  DOCUMENT_STATUSES
} from '@namespace/account';

export const VERIFICATION_STATUS_TEXT = {
  [DOCUMENT_STATUSES.NOT_VERIFIED]: {
    title: 'web.deposit.unverifieduser.info',
    subTitle: '',
    additionalText: 'web.deposit.unverifieduser.notification.freespinbonus',
    button: { text: 'web.deposit.unverifieduser.button', linkTo: 'profilePage' }
  },
  [DOCUMENT_STATUSES.PENDING]: {
    title: 'web.deposit.documentspending.info',
    subTitle: '',
    additionalText: '',
    button: ''
  },
  [DOCUMENT_STATUSES.ADDITIONAL_DOCUMENT_REQUIRED_NOT_OTHER]: {
    title: 'web.deposit.additionalinfo.notother.title',
    subTitle: 'web.profile.additional.info.body',
    additionalText: '',
    button: {
      text: 'web.deposit.additionalinfo.notother.button',
      linkTo: 'additionalInformationRequired'
    }
  },
  [DOCUMENT_STATUSES.ADDITIONAL_DOCUMENT_REQUIRED_OTHER]: {
    title: 'web.deposit.additionalinfo.other.title',
    subTitle: 'web.deposit.additionalinfo.other.body',
    additionalText: '',
    button: ''
  }
};

export const VERIFICATION_STATUS_ADDITIONAL_INFO_BY_CODE = {
  [ADDITIONAL_INFO_DOC_TYPE_OTHER_NO_EMAIL_CODE]: {
    title: 'web.deposit.additionalinfo.other.title',
    subTitle: 'web.deposit.additionalinfo.other.noemail1',
    subTitle2: 'web.deposit.additionalinfo.other.noemail2',
    additionalText: '',
    button: ''
  }
};
