import { AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const Alternate = ({
  onAction,
  buttonText = 'web.forgotpassword.phone.buttonagain',
  dividerReverse = false
}) => {
  const { t } = useI18n();

  return (
    <Box
      className={styles.alternative}
      direction={dividerReverse ? 'column-reverse' : 'column'}
      gap="m"
    >
      <Box className={styles.dividerContainer}>
        <AText
          breed="R"
          size="m"
          color="txt_color_2"
          className={styles.divider}
        >
          {t('web.forgotpassword.phone.divider')}
        </AText>
      </Box>
      <Box align="center" justify="center" className={styles.button}>
        <Button
          size="l"
          intent="secondary"
          actionType="color1"
          onClick={onAction}
          fullWidth={true}
        >
          {t(buttonText)}
        </Button>
      </Box>
    </Box>
  );
};
