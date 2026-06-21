import { FC } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

type TurnOffConfirmDialogProps = {
  onSubmit: () => void;
  onCancel: () => void;
  type: string;
};

const TurnOffConfirmDialog: FC<TurnOffConfirmDialogProps> = ({
  onSubmit,
  onCancel,
  type
}) => {
  const { isMobile } = useDeviceStore();
  const { t } = useI18n();

  return (
    <Box direction="column" className={styles.wrapper}>
      <Box {...(isMobile ? { justify: 'center' } : {})} bottom="m">
        <AText
          {...(isMobile ? { align: 'center' } : {})}
          breed="B"
          size="l"
          color="po_txt_color_1"
        >
          {t(`responsibleGambling.limits.${type}.confirmDialog.header.off`)}
        </AText>
      </Box>

      <Box {...(isMobile ? { justify: 'center' } : {})} bottom="ms">
        <AText
          {...(isMobile ? { align: 'center' } : {})}
          breed="R"
          size="m"
          color="po_txt_color_1"
        >
          {t(`responsibleGambling.limits.${type}.confirmDialog.text.off`)}
        </AText>
      </Box>

      <Box bottom="s" gap="s">
        <Button
          type="button"
          actionType="color2"
          intent="primary"
          size="l"
          fullWidth={true}
          onClick={onCancel}
        >
          {t('responsibleGambling.limits.confirmDialog.cancel')}
        </Button>
        <Button
          type="button"
          actionType="color1"
          intent="primary"
          size="l"
          fullWidth={true}
          onClick={onSubmit}
        >
          {t('responsibleGambling.limits.confirmDialog.accept')}
        </Button>
      </Box>
    </Box>
  );
};

export default TurnOffConfirmDialog;
