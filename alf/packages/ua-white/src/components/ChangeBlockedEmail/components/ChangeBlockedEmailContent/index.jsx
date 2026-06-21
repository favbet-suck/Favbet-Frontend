import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { ChangeEmailForm } from '../ChangeEmailForm';

import styles from './index.module.css';

export const ChangeBlockedEmailContent = () => {
  const { t } = useI18n();

  return (
    <Box direction="column" justify="center" className={styles.wrapper}>
      <AText breed="BU" color="txt_color_3" size="2xl" align="center">
        {t('web.login.newemail.1')}
      </AText>
      <Box top="m">
        <AText color="txt_color_3">{t('web.login.newemail.2')}</AText>
      </Box>
      <Box top="m" direction="column">
        <div>
          <AText color="txt_color_3">{t('web.login.newemail.3')}</AText>
          &nbsp;
          <AText color="txt_color_3" breed="B">
            {t('web.login.newemail.data')}
          </AText>
        </div>
        <AText color="txt_color_3">{t('web.login.newemail.4')}</AText>
      </Box>
      <ChangeEmailForm />
    </Box>
  );
};
