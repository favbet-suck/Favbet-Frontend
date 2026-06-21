import { useConfig } from '@namespace/cms';
import { useThemeComponents } from '@namespace/themes';
import { EmailConfirmation } from '../../common/EmailConfirmation';

export const EmailVerificationError = ({ id }) => {
  const { config } = useConfig(id);
  const { EmailVerificationError: PartnerEmailVerificationError } =
    useThemeComponents();

  if (PartnerEmailVerificationError) {
    return <PartnerEmailVerificationError />;
  }

  return <EmailConfirmation pageConfig={config} isSuccessPage={false} />;
};
