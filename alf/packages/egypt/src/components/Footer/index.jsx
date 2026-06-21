import clsx from 'clsx';
import { Box } from '@alf/uikit';
import {
  Contacts,
  LanguageSwitch,
  NavigationSection,
  PaymentMethods,
  Restrictions,
  SecureVerification
} from './components/index';
import { useFooterConfig } from './hooks/useFooterConfig';

import styles from './index.module.css';

export const Footer = () => {
  const { navigation, paymentMethods, contacts, isCompact } = useFooterConfig();

  return (
    <Box padding="l" direction="column" className={styles.footer}>
      <LanguageSwitch />
      <Box
        gap="l"
        className={clsx(styles.sections, isCompact && styles.sectionsCompact)}
      >
        <Box gap="l" className={styles.links}>
          {navigation.map((nav) => (
            <NavigationSection key={nav.id} {...nav} />
          ))}
        </Box>
        <Box direction="column" gap="ms">
          <PaymentMethods paymentMethods={paymentMethods} />
          <SecureVerification />
        </Box>
        <Contacts contacts={contacts} />
      </Box>
      <Restrictions />
    </Box>
  );
};
