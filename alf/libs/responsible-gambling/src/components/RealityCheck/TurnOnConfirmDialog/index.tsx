import { FC, PropsWithChildren } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

interface IProps extends PropsWithChildren {
  onCancel: () => void;
  onSubmit: () => void;
}

export const TurnOnConfirmDialog: FC<IProps> = ({
  children,
  onCancel,
  onSubmit
}) => {
  const { t } = useI18n();

  return (
    <Box direction="column">
      <Box bottom="m">
        <AText breed="B" className={styles.title}>
          {t('responsibleGambling.realityCheck.confirmDialog.headerTurnOn')}
        </AText>
      </Box>

      {children}

      <Box>
        <AText>
          {t('responsibleGambling.realityCheck.confirmDialog.textTurnOn.part1')}
        </AText>
      </Box>
      <Box bottom="ms">
        <AText>
          {t('responsibleGambling.realityCheck.confirmDialog.textTurnOn.part2')}
        </AText>
      </Box>

      <Box bottom="s">
        <Button
          type="button"
          actionType="color1"
          intent="secondary"
          size="l"
          fullWidth={true}
          onClick={onSubmit}
        >
          {t('responsibleGambling.realityCheck.confirmDialog.acceptTurnOn')}
        </Button>
      </Box>

      <Button
        type="button"
        actionType="color1"
        intent="primary"
        size="l"
        onClick={onCancel}
      >
        {t('responsibleGambling.realityCheck.confirmDialog.cancelTurnOn')}
      </Button>
    </Box>
  );
};
