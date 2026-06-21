import { useCallback } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { useHistory } from '@namespace/router';

import styles from './index.module.css';

export const ConfirmEmailContent = () => {
  const { t } = useI18n();

  const { push } = useHistory();
  const { login } = useGeneralRoutes();

  const onClick = useCallback(() => {
    push(login);
  }, [login, push]);

  return (
    <Box direction="column" gap="m" className={styles.wrapper}>
      <Box justify="center">
        <Image
          name="general/email_success"
          width="101px"
          height="116px"
          alt="email"
        />
      </Box>

      <AText breed="BU" color="txt_color_3" size="2xl" align="center">
        {t('web.login.successconfirmemail.1')}
      </AText>

      <AText color="txt_color_3">{t('web.login.successconfirmemail.2')}</AText>

      <Button
        onClick={onClick}
        fullWidth={true}
        intent="primary"
        actionType="color1"
        size="xl"
      >
        {t('web.login.successconfirmemail.button')}
      </Button>
    </Box>
  );
};
