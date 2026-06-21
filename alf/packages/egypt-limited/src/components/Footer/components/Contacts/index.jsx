import { AText, Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const Contacts = ({ contacts = [] }) => {
  const { t } = useI18n();

  const handleContactClick = (contact) => {
    logAction(LOG_ACTIONS.CLICK_SUPPORT, {
      type: contact.type
    });
    contact.action?.();
  };

  return (
    <Box direction="column" gap="m">
      <AText breed="B">{t('footer.contacts.title')}</AText>
      <Box gap="s">
        {contacts.map((contact) => {
          const { type, link } = contact;
          return (
            <Box
              key={type}
              href={link}
              align="center"
              onClick={() => handleContactClick(contact)}
              className={styles.contact}
              component={link ? 'a' : 'div'}
            >
              <img
                src={`/minio/footer/snippets/contacts/${type}.svg`}
                alt={type}
              />
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};
