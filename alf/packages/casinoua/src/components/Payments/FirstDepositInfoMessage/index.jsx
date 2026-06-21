import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon, Image } from '@namespace/icons2';
import { WithdrawPaymentsInfo } from '../../EmptyProfile/components/WithdrawPaymentsInfo';

import styles from './index.module.css';

const FirstDepositInfoMessage = () => {
  const { t } = useI18n();
  const { deposit } = useGeneralRoutes();
  return (
    <Box direction="column">
      <WithdrawPaymentsInfo />
      <Box direction="column" gap="m" className={styles.contentWrapper}>
        <Box align="center" direction="column" padding="0 m m m" gap="ms">
          <Image name="general/not_verified" className={styles.image} />
          <AText align="center" breed="B" color="po_txt_color_1" size="xl">
            {t('personalOffice.payments.emptyDeposit.info')}
          </AText>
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
