import { VerificationCollapse } from '../../ProfileAccountVerification/components/VerificationCollapse';

export const RADIO_GROUP_ELEMENTS = [
  {
    value: 'diia',
    label: (
      <VerificationCollapse
        image="general/diia"
        title="web.documents.verification.diia.option_label"
        subTitle="web.documents.verification.diia.option.subtext"
      />
    )
  },
  {
    value: 'bankId',
    label: (
      <VerificationCollapse
        image="general/bankId"
        title="web.profile.verification.methods.bankid.lable"
      />
    )
  },
  {
    value: 'photo',
    label: (
      <VerificationCollapse
        icon="icons/general/camera"
        iconColor="po_txt_color_1"
        title="web.profile.verification.methods.photo.lable"
      />
    )
  },
  {
    value: 'video',
    label: (
      <VerificationCollapse
        icon="icons/general/video"
        iconColor="po_txt_color_1"
        title="web.documents.verification.videoverification.option_label"
      />
    )
  }
];
