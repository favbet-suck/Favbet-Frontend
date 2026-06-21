import { isEmpty } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { ACTION_LOCATIONS, LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const Contacts = () => {
  const { t } = useI18n();
  const { crypto } = useOtherSettings();
  const { wallets = [] } = crypto;

  if (isEmpty(wallets)) {
    return null;
  }

  return (
    <Box justify="center" direction="column" className={styles.contactsWrapper}>
      <AText
        size="m"
        color="footer_txt_2"
        className={styles.title}
        transform="uppercase"
      >
        {t('footer.contacts.title')}
      </AText>
      <Box className={styles.emailInfoWrapper}>
        <Box
          className={styles.emailWrapper}
          align="center"
          onClick={() =>
            logAction(LOG_ACTIONS.MENU_CLICK, {
              label: 'Contact us',
              location: ACTION_LOCATIONS.FOOTER
            })
          }
        >
          <Icon name="icons/general/item/mail" color="txt_color_2" size="s" />

          <AText
            to={`mailto:${t('footer.contacts.email')}`}
            component={LocalizedLink}
            rel="noreferrer"
            color="txt_color_2"
            className={styles.email}
          >
            {t('footer.contacts.email')}
          </AText>
        </Box>
      </Box>
    </Box>
  );
};
