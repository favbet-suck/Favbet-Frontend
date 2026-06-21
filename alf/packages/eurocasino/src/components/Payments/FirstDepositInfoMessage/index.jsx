import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon, Image } from '@namespace/icons2';

import styles from './index.module.css';

const FirstDepositInfoMessage = () => {
  const { t } = useI18n();
  const { deposit } = useGeneralRoutes();
  return (
    <Box direction="column">
      <Box direction="column" gap="s" className={styles.contentWrapper}>
        <Box align="center" direction="column" padding="m" gap="ms">
          <AText align="center" color="po_txt_color_3" size="l">
            {t('personalOffice.payments.emptyDeposit.info')}
          </AText>
          <Image name="general/purse" className={styles.image} />
        </Box>
        <Button
          intent="primary"
          actionType="color1"
          size="xl"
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
