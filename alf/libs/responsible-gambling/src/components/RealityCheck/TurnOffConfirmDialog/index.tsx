import { FC } from 'react';
import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

interface IProps {
  onCancel: () => void;
  onSubmit: () => void;
  classNames?: {
    wrapperClassName?: string;
    titleClassName?: string;
    textClassName?: string;
    buttonsClassName?: string;
  };
}

export const TurnOffConfirmDialog: FC<IProps> = ({
  classNames = {},
  onCancel,
  onSubmit
}) => {
  const { t } = useI18n();

  const {
    wrapperClassName = '',
    titleClassName = '',
    textClassName = '',
    buttonsClassName = ''
  } = classNames;

  return (
    <Box direction="column" className={wrapperClassName}>
      <AText breed="B" className={clsx(styles.title, titleClassName)}>
        {t('responsibleGambling.realityCheck.confirmDialog.headerTurnOff')}
      </AText>

      <AText className={clsx(styles.text, textClassName)}>
        {t('responsibleGambling.realityCheck.confirmDialog.textTurnOff')}
      </AText>

      <Box
        direction="column"
        className={clsx(styles.buttons, buttonsClassName)}
      >
        <Button
          type="button"
          actionType="color1"
          intent="secondary"
          size="l"
          fullWidth={true}
          onClick={onSubmit}
        >
          {t('responsibleGambling.realityCheck.confirmDialog.acceptTurnOff')}
        </Button>

        <Button
          type="button"
          actionType="color1"
          intent="primary"
          size="l"
          onClick={onCancel}
        >
          {t('responsibleGambling.realityCheck.confirmDialog.cancelTurnOff')}
        </Button>
      </Box>
    </Box>
  );
};
