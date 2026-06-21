import { useCallback } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { useVerifyUrl } from '@namespace/payments-sw';
import { useHistory } from '@namespace/router';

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
      <Box bottom="s">
        <Image name="general/not_verified" />
      </Box>
      <Box bottom="m">
        <AText breed="BU" size="l" color="po_txt_color_1" align="center">
          {t('web.balance.sw.forms.unverified.guide.title')}
        </AText>
      </Box>
      <Box bottom="l">
        <AText breed="R" size="l" color="po_txt_color_1" align="center">
          {t('web.balance.sw.forms.unverified.guide.text')}
        </AText>
      </Box>
      <Button
        className={styles.button}
        intent="primary"
        actionType="color1"
        size="xl"
        onClick={handleClick}
        isNextButton={true}
      >
        {t('web.balance.sw.forms.unverified.button.profile')}
      </Button>
    </Box>
  );
};
