import { useThemeComponents } from '@namespace/themes';

type SocialRegisterRulesConfirmNotificationProps = Record<string, unknown>;

// FYI: only for ua13 partner for now
export const SocialRegisterRulesConfirmNotification = (
  props: SocialRegisterRulesConfirmNotificationProps
) => {
  const {
    SocialRegisterRulesConfirmNotification:
      PartnerSocialRegisterRulesConfirmNotification
  } = useThemeComponents();

  if (PartnerSocialRegisterRulesConfirmNotification) {
    return <PartnerSocialRegisterRulesConfirmNotification {...props} />;
  }

  return null;
};
