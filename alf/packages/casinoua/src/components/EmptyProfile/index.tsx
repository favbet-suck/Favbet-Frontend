import { AText, Box, Button } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon, Image } from '@namespace/icons2';
import { WithdrawPaymentsInfo } from './components/WithdrawPaymentsInfo';

import styles from './index.module.css';

export const EmptyProfile = () => {
  const { t } = useI18n();
  const { profilePage } = useGeneralRoutes();

  return (
    <Box gap="m" direction="column" component={PersonalOfficeWrapper}>
      <Box className={styles.infoBlock}>
        <Box>
          <Icon
            name="icons/general/alert/info"
            size="s"
            color="accent_color_2"
          />
        </Box>
        <AText color="txt_color_1" size="s">
          {t('personalOffice.balance.sw.withdraw.forms.attentionMessage')}
        </AText>
      </Box>
      <Box className={styles.infoBlock}>
        <Box>
          <Icon
            name="icons/general/alert/info"
            size="s"
            color="accent_color_2"
          />
        </Box>
        <AText color="txt_color_1" size="s">
          {t('personalOffice.balance.sw.additional.withdraw.infoMessage')}
        </AText>
      </Box>
      <WithdrawPaymentsInfo />
      <Box direction="column" gap="m" className={styles.contentWrapper}>
        <Box align="center" direction="column" padding="0 m m m" gap="ms">
          <Image name="general/not_verified" className={styles.image} />
          <AText align="center" breed="B" color="po_txt_color_1" size="l">
            {t('personalOffice.documents.shortRegistration.infoPart1')}
          </AText>
        </Box>
        <Button
          isNextButton={true}
          intent="primary"
          actionType="color1"
          size="xl"
          component={LocalizedLink}
          to={profilePage}
        >
          {t('personalOffice.documents.shortRegistration.button')}
        </Button>
      </Box>
    </Box>
  );
};
