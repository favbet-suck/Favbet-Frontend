import { AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const Alternate = ({
  onAction,
  buttonText = 'web.forgotpassword.phone.buttonagain',
  dividerReverse = false,
  buttonProps = {
    intent: 'tertiary',
    actionType: 'color1'
  }
}) => {
  const { t } = useI18n();

  return (
    <Box
      className={styles.alternative}
      direction={dividerReverse ? 'column-reverse' : 'column'}
      gap="m"
    >
      <AText className={styles.divider} breed="R" size="m" color="txt_color_2">
        {`${t('web.forgotpassword.phone.divider')} `}
      </AText>
      <Box align="center" justify="center" className={styles.button}>
        <Button size="xl" fullWidth={true} {...buttonProps} onClick={onAction}>
          {t(buttonText)}
        </Button>
      </Box>
    </Box>
  );
};
