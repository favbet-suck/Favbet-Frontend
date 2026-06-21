import { useCallback } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import { useVerifyUrl } from '../../../../../hooks';

import styles from './index.module.css';

export const UnverifiedUserScreen = () => {
  const { t } = useI18n();
  const { push } = useHistory();
  const getVerifyUrl = useVerifyUrl();
  const redirectUrl = getVerifyUrl();
  const handleClick = useCallback(() => push(redirectUrl), [push, redirectUrl]);

  return (
    <Box
      className={styles.general}
      align="center"
      justify="center"
      direction="column"
    >
      <Box bottom="m">
        <Image name="general/personal-data" className={styles.icon} />
      </Box>
      <Box bottom="s">
        <AText breed="B" size="xl" color="po_txt_color_1" align="center">
          {t('web.balance.sw.forms.unverified.guide.title')}
        </AText>
      </Box>
      <Box bottom="m">
        <AText breed="R" size="l" color="po_txt_color_3" align="center">
          {t('web.balance.sw.forms.unverified.guide.text')}
        </AText>
      </Box>
      <Button
        intent="secondary"
        actionType="color1"
        size="m"
        onClick={handleClick}
      >
        {t('web.balance.sw.forms.unverified.button.profile')}
      </Button>
    </Box>
  );
};
