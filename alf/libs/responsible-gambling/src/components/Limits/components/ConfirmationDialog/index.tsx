import { FC, PropsWithChildren } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

interface IProps extends PropsWithChildren {
  type: string;
  buttonsProps?: {
    submit?: Record<string, unknown>;
    cancel?: Record<string, unknown>;
  };
  handleAccept: () => void;
  handleCancel: () => void;
}

const DEFAULT_BUTTONS_PROPS = {
  submit: { intent: 'primary', actionType: 'color1' },
  cancel: { intent: 'quaternary', actionType: 'color4' }
} as const;

export const ConfirmationDialog: FC<IProps> = ({
  type,
  children,
  buttonsProps = DEFAULT_BUTTONS_PROPS,
  handleCancel,
  handleAccept
}) => {
  const { t } = useI18n();

  return (
    <Box direction="column" className={styles.wrapper}>
      <AText breed="B" color="po_txt_color_1" className={styles.title}>
        {t(`responsibleGambling.limits.${type}.confirmDialog.header`)}
      </AText>
      {children}
      <AText breed="R" size="m" color="po_txt_color_1" className={styles.text}>
        {t(`responsibleGambling.limits.${type}.confirmDialog.text`)}
      </AText>
      <AText breed="R" size="m" color="po_txt_color_1" className={styles.text}>
        {t(`responsibleGambling.limits.${type}.confirmDialog.text2`)}
      </AText>
      <AText breed="R" size="m" color="po_txt_color_1" className={styles.text}>
        {t(`responsibleGambling.limits.${type}.confirmDialog.text3`)}
      </AText>
      <Button
        size="l"
        type="button"
        onClick={handleAccept}
        className={styles.acceptButton}
        {...buttonsProps.submit}
      >
        {t('responsibleGambling.limits.confirmDialog.accept')}
      </Button>
      <Button
        type="button"
        actionType="color1"
        intent="secondary"
        size="l"
        onClick={handleCancel}
        {...buttonsProps.cancel}
      >
        {t('responsibleGambling.limits.confirmDialog.cancel')}
      </Button>
    </Box>
  );
};
