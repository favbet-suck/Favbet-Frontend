import { FC, PropsWithChildren } from 'react';
import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { useSiteSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

interface IProps extends PropsWithChildren {
  classNames?: {
    wrapper?: string;
    text?: string;
  };
  handleAccept: () => void;
  handleCancel: () => void;
}

export const ConfirmationDialog: FC<IProps> = ({
  children,
  classNames,
  handleAccept,
  handleCancel
}) => {
  const { t } = useI18n();
  const { responsibleGambling } = useSiteSettings();
  const showSelfExclusionMessage =
    responsibleGambling?.showSelfExclusionMessage !== false;

  const { wrapper = '', text = '' } = classNames || {};

  return (
    <Box direction="column" className={clsx(styles.wrapper, wrapper)}>
      <AText breed="B" color="po_txt_color_1" className={styles.title}>
        {t(`responsibleGambling.exclusionLimit.confirmDialog.header`)}
      </AText>
      {children}
      <AText
        breed="R"
        color="po_txt_color_1"
        className={clsx(styles.text, text)}
      >
        {t(`responsibleGambling.exclusionLimit.confirmDialog.text3`)}
      </AText>
      {showSelfExclusionMessage && (
        <AText
          breed="R"
          size="m"
          color="po_txt_color_1"
          className={clsx(styles.text, text)}
        >
          {t(`responsibleGambling.exclusionLimit.confirmDialog.text4`)}
        </AText>
      )}

      <Button
        type="button"
        actionType="color1"
        intent="secondary"
        size="l"
        onClick={handleAccept}
        className={styles.acceptButton}
      >
        {t(`responsibleGambling.exclusionLimit.confirmDialog.accept`)}
      </Button>
      <Button
        type="button"
        actionType="color1"
        intent="primary"
        size="l"
        onClick={handleCancel}
      >
        {t(`responsibleGambling.exclusionLimit.confirmDialog.cancel`)}
      </Button>
    </Box>
  );
};
