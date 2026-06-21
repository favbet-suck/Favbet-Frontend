import { HaveAnAccount as CoreHaveAnAccount } from '@namespace/auth';
import { useGeneralRoutes } from '@namespace/cms';
import { useIsAuthInModalOpened } from '@namespace/page-in-modal';
import { useSearchParams } from '@namespace/router';

import styles from './index.module.css';

export const HaveAnAccount = () => {
  const { redirectUrl } = useSearchParams();

  const { login: loginModal, loginPage } = useGeneralRoutes();

  const isAuthInModal = useIsAuthInModalOpened();

  return (
    <CoreHaveAnAccount
      classNames={{
        haveAnAccountClassName: styles.haveAnAccountClassName,
        registerClassName: styles.haveAnAccountWrapper
      }}
      to={
        isAuthInModal
          ? `${loginModal}?from=registration-page${
              redirectUrl ? `&redirectUrl=${redirectUrl}` : ''
            }`
          : loginPage
      }
      text="register.steps.welcome.haveAnAccount"
      textColor="txt_color_1"
      textSize="m"
      linkText="register.steps.welcome.login"
      linkSize="m"
      linkColor="txt_link"
      linkBreed="R"
    />
  );
};
