import { Box } from '@alf/uikit';
import { useAuthMethod } from '../../../../hooks';
import { AuthMethodTabs } from '../../../AuthMethodTabs';
import { HaveAnAccount } from './components/HaveAnAccount';
import { RegisterForm } from './components/RegisterForm';

import styles from './index.module.css';

const Single = (props) => {
  const { tabIndex, isEmail, isEnabled, handleTabIndexChange } =
    useAuthMethod();

  return (
    <Box direction="column" className={styles.registerStepper}>
      {isEnabled && (
        <AuthMethodTabs
          tabIndex={tabIndex}
          handleTabIndexChange={handleTabIndexChange}
        />
      )}
      <RegisterForm key={tabIndex} isMethodEmail={isEmail} {...props}>
        <HaveAnAccount />
      </RegisterForm>
    </Box>
  );
};

export default Single;
