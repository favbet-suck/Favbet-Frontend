import { FC } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { PERIODS } from '../../../../constants';
import { SelfExclusionData } from '../../types';

import styles from './index.module.css';

type ConfirmationDialogProps = {
  handleAccept: () => void;
  handleCancel: () => void;
  limitData: Partial<SelfExclusionData>;
};

const ConfirmationDialog: FC<ConfirmationDialogProps> = ({
  handleAccept,
  handleCancel,
  limitData = {}
}) => {
  const { activeSince, activeTill, period } = limitData;
  const { t } = useI18n();

  return (
    <Box direction="column" align="center" className={styles.wrapper}>
      <AText breed="B" size="l" color="po_txt_color_1">
        {t(`responsibleGambling.exclusionLimit.confirmDialog.header`)}
      </AText>
      <Box
        wrap={true}
        margin="s 0 0 0"
        align="center"
        justify="center"
        gap="xs"
      >
        <AText breed="R" size="l" color="po_txt_color_1">
          {t(`responsibleGambling.exclusionLimit.confirmDialog.text`)}
        </AText>
        <Box align="center" gap="xs">
          <AText breed="R" size="l" color="po_txt_color_1">
            {t(`responsibleGambling.exclusionLimit.confirmDialog.text1`)}
          </AText>
          <AText breed="B" size="l" color="po_txt_color_1">
            {activeSince}
          </AText>
          {period !== PERIODS.INDEFINITE && (
            <AText breed="R" size="l" color="po_txt_color_1">
              {t(`responsibleGambling.exclusionLimit.confirmDialog.text2`)}
            </AText>
          )}
          {period !== PERIODS.INDEFINITE && (
            <AText breed="B" size="l" color="po_txt_color_1">
              {activeTill}
            </AText>
          )}
        </Box>
      </Box>
      <AText
        align="center"
        breed="R"
        size="l"
        color="po_txt_color_1"
        className={styles.text}
      >
        {t(`responsibleGambling.exclusionLimit.confirmDialog.text3`)}
      </AText>
      <Box gap="s" top="ms" className={styles.buttonsWrapper}>
        <Button
          type="button"
          actionType="color2"
          intent="primary"
          size="l"
          fullWidth={true}
          onClick={handleCancel}
        >
          {t(`responsibleGambling.exclusionLimit.confirmDialog.cancel`)}
        </Button>
        <Button
          type="button"
          actionType="color1"
          intent="primary"
          size="l"
          fullWidth={true}
          onClick={handleAccept}
          className={styles.acceptButton}
        >
          {t(`responsibleGambling.exclusionLimit.confirmDialog.accept`)}
        </Button>
      </Box>
    </Box>
  );
};

export default ConfirmationDialog;
