import { AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const Alternate = ({ onTryAgain }) => {
  const { t } = useI18n();

  return (
    <Box className={styles.alternative} direction="column" gap="ms">
      <AText
        className={styles.divider}
        breed="R"
        size="l"
        color="po_txt_color_3"
      >
        {`${t('web.forgotpassword.phone.divider')} `}
      </AText>
      <Box align="center" justify="center" className={styles.button}>
        <Button
          intent="secondary"
          size="xl"
          actionType="color3"
          onClick={onTryAgain}
          fullWidth={true}
        >
          {t('web.forgotpassword.phone.buttonagain')}
        </Button>
      </Box>
    </Box>
  );
};
