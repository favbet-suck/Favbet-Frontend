import { Box } from '@alf/uikit';
import { HTMLSnippet } from '@namespace/snippets';
import { useAuthMethod } from '../../../../hooks';
import { AuthMethodTabs } from '../../../AuthMethodTabs';
import { LoginForm } from './components/LoginForm';

import styles from './index.module.css';

export const Welcome = ({ snippetId = '', classNames = {}, ...props }) => {
  const { tabIndex, isEmail, isEnabled, handleTabIndexChange } =
    useAuthMethod();

  const { snippetClassName = '', ...restClassNames } = classNames;

  return (
    <>
      {Boolean(snippetId) && (
        <HTMLSnippet className={snippetClassName} snippetId={snippetId} />
      )}
      <Box direction="column" className={styles.container}>
        {isEnabled && (
          <AuthMethodTabs
            tabIndex={tabIndex}
            handleTabIndexChange={handleTabIndexChange}
          />
        )}
        <LoginForm
          key={tabIndex}
          isMethodEmail={isEmail}
          classNames={restClassNames}
          {...props}
        />
      </Box>
    </>
  );
};
