import { AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import Support from '../../../Support';

import styles from './index.module.css';

const icon = `/images/bonuses/depositBonuses/selectable/funds.png`;

export const BonusInfoPopup = ({ handleCloseClick, handleDepositClick }) => {
  const { t } = useI18n();

  return (
    <>
      <Box direction="column" gap="m" className={styles.container}>
        <Box onClick={handleCloseClick} className={styles.closeIcon}>
          <Icon
            name="icons/general/close"
            size="s"
            color="line_stepper_default"
          />
        </Box>

        <AText align="center" size="2xl" breed="B" color="po_txt_color_1">
          {t('web.deposit.close.confirmation.title')}
        </AText>
        <Box gap="m" className={styles.bonusInfo}>
          <img src={icon} alt="bonus" className={styles.bonusImage} />

          <Box direction="column" justify="center">
            <AText size="l" breed="R" color="input_txt">
              <AText size="l" breed="BU" color="input_txt">
                {t('web.deposit.close.confirmation.percentOfDeposit')}
              </AText>
              {t('web.deposit.close.confirmation.onDeposit')}
            </AText>

            <AText size="s" breed="R" color="input_help_txt">
              {t('web.deposit.close.confirmation.minDeposit')}
            </AText>
          </Box>
        </Box>
        <Button
          onClick={handleDepositClick}
          className={styles.btn}
          intent="primary"
          actionType="color1"
          size="xl"
        >
          {t('web.deposit.intentdepositpopup.depositbutton')}
        </Button>
        <Box>
          <Support className={styles.support} />
        </Box>
      </Box>
    </>
  );
};
