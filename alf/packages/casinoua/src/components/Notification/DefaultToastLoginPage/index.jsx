import DefaultToast from '../DefaultToast';

import styles from './index.module.css';

const DefaultToastLoginPage = (props) => {
  const { notificationProps } = props;
  const { message } = notificationProps || {};

  return (
    <DefaultToast
      internalClassNames={{ floatingRight: styles.floatingRight }}
      message={message}
      {...props}
    />
  );
};

export default DefaultToastLoginPage;
