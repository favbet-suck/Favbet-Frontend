import { FC } from 'react';
import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

interface IProps {
  type: string;
  classNames?: Record<string, string>;
  onSubmit: () => void;
  onCancel: () => void;
}

export const TurnOffConfirmDialog: FC<IProps> = ({
  type,
  classNames = {},
  onSubmit,
  onCancel
}) => {
  const { t } = useI18n();

  const { wrapperClassName = '', titleClassName = '' } = classNames;

  return (
    <Box direction="column" className={clsx(styles.wrapper, wrapperClassName)}>
      <Box bottom="m" className={titleClassName}>
        <AText breed="B" size="l" color="po_txt_color_1">
          {t(`responsibleGambling.limits.${type}.confirmDialog.header.off`)}
        </AText>
      </Box>

      <AText size="m" breed="R" color="po_txt_color_1" className={styles.text}>
        {t(`responsibleGambling.limits.${type}.confirmDialog.text.off`)}
      </AText>

      <Button
        type="button"
        actionType="color1"
        intent="secondary"
        size="l"
        fullWidth={true}
        className={styles.button}
        onClick={onSubmit}
      >
        {t('responsibleGambling.limits.confirmDialog.accept')}
      </Button>

      <Button
        type="button"
        actionType="color1"
        intent="primary"
        size="l"
        onClick={onCancel}
      >
        {t('responsibleGambling.limits.confirmDialog.cancel')}
      </Button>
    </Box>
  );
};
