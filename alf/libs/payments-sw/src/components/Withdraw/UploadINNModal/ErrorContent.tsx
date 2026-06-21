import { FC } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';

import styles from './index.module.css';

type ErrorContentProps = {
  onReset: () => void;
};

const ErrorContent: FC<ErrorContentProps> = ({ onReset }) => {
  const { t } = useI18n();

  return (
    <Box direction="column" flexGrow="1" align="center">
      <Image name="general/error" className={styles.errorContentImage} />

      <AText
        align="center"
        color="po_txt_color_1"
        breed="B"
        size="m"
        className={styles.errorContentMessage}
      >
        {t('balance.withdraw.ptin.ptinVerificationWindow.error.internal')}
      </AText>

      <Button
        onClick={onReset}
        type="submit"
        className={styles.errorContentButton}
      >
        {t('balance.withdraw.ptinVerificationWindow.button.tryAgain')}
      </Button>
    </Box>
  );
};

export default ErrorContent;
