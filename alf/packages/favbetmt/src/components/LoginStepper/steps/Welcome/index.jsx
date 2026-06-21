import { Welcome as CoreWelcome } from '@namespace/auth';
import { useOtherSettings } from '@namespace/cms';
import TermsLink from './TermsLink';

export const Welcome = (props = {}) => {
  const { loginConfig = {} } = useOtherSettings();
  const { loginTermsSnippetId } = loginConfig;
  return (
    <>
      <CoreWelcome usernameType="email" {...props} />
      {loginTermsSnippetId && <TermsLink snippetId={loginTermsSnippetId} />}
    </>
  );
};
