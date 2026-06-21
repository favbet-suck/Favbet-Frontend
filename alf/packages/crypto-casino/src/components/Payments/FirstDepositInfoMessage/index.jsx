import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon, Image } from '@namespace/icons2';

import styles from './index.module.css';

const FirstDepositInfoMessage = () => {
  const { t } = useI18n();
  const { deposit } = useGeneralRoutes();
  return (
    <Box justify="center">
      <Box
        className={styles.wrapperEmptyDeposit}
        direction="column"
        align="center"
        padding="l 0 m"
      >
        <Image name="general/empty_card" />
        <AText align="center" breed="B" color="po_txt_color_1" size="l">
          {t('personalOffice.payments.emptyDeposit.info')}
        </AText>
        <Button
          intent="primary"
          actionType="color1"
          size="xl"
          className={styles.button}
          contentClass={styles.content}
          component={LocalizedLink}
          to={deposit}
        >
          <Icon className={styles.icon} size="m" name="icons/general/add" />
          {t('personalOffice.payments.emptyDeposit.button')}
        </Button>
      </Box>
    </Box>
  );
};

export default FirstDepositInfoMessage;
