import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';

import styles from './index.module.css';

const SuccessContent = () => {
  const { t } = useI18n();

  return (
    <Box direction="column" flexGrow="1" align="center">
      <Image name="general/success" className={styles.successContentImage} />

      <AText
        align="center"
        color="po_txt_color_1"
        breed="R"
        size="l"
        className={styles.successContentDescription}
      >
        {t(
          'balance.withdraw.ptinVerificationWindow.successNotification.description'
        )}
      </AText>

      <AText align="center" color="po_txt_color_1" breed="B" size="l">
        {t(
          'balance.withdraw.ptinVerificationWindow.successNotification.hint.part1'
        )}
      </AText>

      <AText
        align="center"
        color="po_txt_color_1"
        breed="B"
        size="l"
        className={styles.successContentHint}
      >
        {t(
          'balance.withdraw.ptinVerificationWindow.successNotification.hint.part2'
        )}
      </AText>
    </Box>
  );
};

export default SuccessContent;
