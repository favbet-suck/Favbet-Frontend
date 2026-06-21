import { useContext } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { PageContext } from '@namespace/cms';
import { useUserStore } from '@namespace/user/src/store';
import PersonalOfficeUserName from './PersonalOfficeUserName';

import styles from './index.module.css';

export { PersonalOfficeUserName };

const Wrapper = ({
  children,
  className = '',
  wrapperClassName = '',
  hideUserName = false,
  ...rest
}) => {
  const { firstName, lastName, middleName, isDefaultRegisteredUser } =
    useUserStore([
      'firstName',
      'lastName',
      'middleName',
      'isDefaultRegisteredUser'
    ]);
  const { page } = useContext(PageContext);
  const { pageConfig = {} } = page;
  const { isDisplayFullNameOnPage = false } = pageConfig;

  return (
    <Box className={clsx(styles.wrapper, wrapperClassName)} direction="column">
      {!hideUserName && isDisplayFullNameOnPage && !isDefaultRegisteredUser && (
        <PersonalOfficeUserName
          firstName={firstName}
          lastName={lastName}
          middleName={middleName}
        />
      )}
      <div className={clsx([className, styles.content])} {...rest}>
        {children}
      </div>
    </Box>
  );
};

export default Wrapper;
