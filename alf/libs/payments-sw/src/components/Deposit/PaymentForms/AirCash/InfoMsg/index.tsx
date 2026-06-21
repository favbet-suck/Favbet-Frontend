import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const InfoMsg = () => {
  const { t } = useI18n();
  return (
    <Box>
      <Icon
        name="icons/general/alert/info"
        size="s"
        color="po_txt_color_3"
        className={styles.infoIcon}
      />
      <Box direction="column">
        <AText breed="R" size="s" color="po_txt_color_3">
          {t(
            'personalOffice.balance.sw.deposit.airCash.forms.attentionMessage'
          )}
        </AText>
        <AText breed="R" size="s" color="po_txt_color_3">
          {t(
            'personalOffice.balance.sw.deposit.airCash.forms.attentionMessage1'
          )}
        </AText>
        <AText breed="R" size="s" color="po_txt_color_3">
          {t(
            'personalOffice.balance.sw.deposit.airCash.forms.attentionMessage2'
          )}
        </AText>
        <AText breed="R" size="s" color="po_txt_color_3">
          {t(
            'personalOffice.balance.sw.deposit.airCash.forms.attentionMessage3'
          )}
        </AText>
        <AText breed="R" size="s" color="po_txt_color_3">
          {t(
            'personalOffice.balance.sw.deposit.airCash.forms.attentionMessage4'
          )}
        </AText>
        <AText breed="R" size="s" color="po_txt_color_3">
          {t(
            'personalOffice.balance.sw.deposit.airCash.forms.attentionMessage5'
          )}
        </AText>
      </Box>
    </Box>
  );
};
