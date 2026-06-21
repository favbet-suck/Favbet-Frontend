import { HaveAnAccount } from '@namespace/auth';

import styles from './index.module.css';

export const HaveAnAccountField = ({ link, analyticAction }) => (
  <HaveAnAccount
    to={link}
    text="register.steps.welcome.haveAnAccount"
    linkText="register.steps.welcome.login"
    linkColor="accent_color_4"
    textColor="txt_color_2"
    classNames={{
      registerClassName: styles.haveAnAccount,
      haveAnAccountClassName: styles.haveAnAccountLink
    }}
    analyticAction={analyticAction}
  />
);
