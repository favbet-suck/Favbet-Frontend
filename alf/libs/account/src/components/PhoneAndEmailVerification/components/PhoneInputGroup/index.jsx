import { FormHelpText, FormRow, RegPhoneField } from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { useAccountStatuses } from '@namespace/user/src/store';
import { VerifyButton } from '../VerifyButton';
import { PhoneButton } from '../VerifyButton/PhoneButton';

const DEFAULT_HINT_PROPS = {
  iconNameStateVerified: 'icons/general/state/success',
  iconNameStateNotVerified: 'icons/general/state/warning',
  iconColorStateNotVerified: 'state_warning',
  iconColorStateVerified: 'state_success',
  iconClassName: '',
  textColor: 'po_txt_color_3',
  hintClassName: ''
};

export const PhoneInputGroup = ({
  rules,
  phoneInputGroupProps,
  regPhoneProps,
  verifyButtonProps,
  buttonProps,
  hintProps = {},
  phoneHintClassName,
  shouldShowVerifyButton,
  verifiedPhoneEditButton
}) => {
  const { t } = useI18n();
  const { isPhoneVerified } = useAccountStatuses();
  const shouldShowPhoneButton = isPhoneVerified && verifiedPhoneEditButton;

  const {
    iconNameStateVerified = DEFAULT_HINT_PROPS.iconNameStateVerified,
    iconNameStateNotVerified = DEFAULT_HINT_PROPS.iconNameStateNotVerified,
    iconColorStateNotVerified = DEFAULT_HINT_PROPS.iconColorStateNotVerified,
    iconColorStateVerified = DEFAULT_HINT_PROPS.iconColorStateVerified,
    iconClassName = DEFAULT_HINT_PROPS.iconClassName,
    textColor = DEFAULT_HINT_PROPS.textColor
  } = hintProps;

  const phoneHint = (
    <FormHelpText
      icon={isPhoneVerified ? iconNameStateVerified : iconNameStateNotVerified}
      iconColor={
        isPhoneVerified ? iconColorStateVerified : iconColorStateNotVerified
      }
      iconClassName={iconClassName}
      textColor={textColor}
      className={phoneHintClassName}
    >
      {t(
        `phoneVerification.phone.message.${isPhoneVerified ? '' : 'not'}verified`
      )}
    </FormHelpText>
  );

  return (
    <>
      <FormRow {...phoneInputGroupProps}>
        <RegPhoneField {...regPhoneProps} rules={rules} />
        {shouldShowVerifyButton && <VerifyButton {...verifyButtonProps} />}
        {shouldShowPhoneButton && (
          <PhoneButton buttonProps={buttonProps} {...verifiedPhoneEditButton} />
        )}
      </FormRow>
      {phoneHint}
    </>
  );
};
