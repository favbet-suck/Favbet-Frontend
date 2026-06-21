import { AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';

import styles from './index.module.css';

export const DefaultPopup = ({
  leaveDepositPopup,
  handleCloseClick,
  handleDepositClick
}) => {
  const { t } = useI18n();
  const { sections } = leaveDepositPopup;

  return (
    <>
      <Box direction="column" gap="m" className={styles.container}>
        <Image name="general/credit-card" className={styles.image} />

        <Box direction="column" gap="m">
          <AText align="center" size="2xl" breed="B" color="po_txt_color_1">
            {t('web.deposit.intentdepositpopup.header')}
          </AText>
          <AText align="center" size="l" breed="R" color="po_txt_color_3">
            {t('web.deposit.intentdepositpopup.subheader')}
          </AText>
        </Box>

        <Box direction="column" gap="s">
          {sections.map((section) => (
            <Box key={section.title} gap="s" align="center">
              <Image name="general/success2" />

              <AText size="l" breed="R" color="po_txt_color_3">
                {t(section.title)}
              </AText>
            </Box>
          ))}
        </Box>

        <Box className={styles.buttonsWrapper} direction="row">
          <Button
            onClick={handleCloseClick}
            className={styles.btn}
            intent="secondary"
            actionType="color1"
            size="xl"
          >
            {t('web.deposit.intentdepositpopup.closebutton')}
          </Button>
          <Button
            onClick={handleDepositClick}
            className={styles.btn}
            intent="primary"
            actionType="color1"
            size="xl"
          >
            {t('web.deposit.intentdepositpopup.depositbutton')}
          </Button>
        </Box>
      </Box>
    </>
  );
};
