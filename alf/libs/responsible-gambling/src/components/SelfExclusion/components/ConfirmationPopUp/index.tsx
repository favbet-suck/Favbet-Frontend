import { FC, PropsWithChildren } from 'react';
import clsx from 'clsx';
import { Box, ModalDialog } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Timer } from '../Timer';

import styles from './index.module.css';

interface IProps extends PropsWithChildren {
  title?: string;
  classNames?: {
    modalDialog?: string;
    wrapperClass?: string;
    modalDialogContent?: string;
  };
  handleCancel: () => void;
  handleAccept: () => void;
}

export const ConfirmationPopUp: FC<IProps> = ({
  title,
  children,
  classNames = {},
  handleCancel,
  handleAccept
}) => {
  const { t } = useI18n();

  const {
    wrapperClass = '',
    modalDialog = '',
    modalDialogContent = ''
  } = classNames;

  return (
    <ModalDialog
      acceptTitle={t(
        'responsibleGambling.exclusionLimit.lastConfirmDialog.confirm'
      )}
      closeTitle={t(
        'responsibleGambling.exclusionLimit.lastConfirmDialog.decline'
      )}
      onCancel={handleCancel}
      onAccept={handleAccept}
      onBlur={handleCancel}
      intentAccept="secondary"
      actionTypeAccept="color1"
      intentCancel="primary"
      actionTypeCancel="color1"
      title={title}
      classNames={{
        wrapperClass: clsx(styles.wrapperClassOverlay, wrapperClass)
      }}
      modalDialogClassNames={modalDialog}
      modalDialogContentClassName={clsx(
        styles.modalDialogContent,
        modalDialogContent
      )}
    >
      <Box align="center" gap="ms" direction="column">
        {children}
        <Timer onCancel={handleCancel} />
      </Box>
    </ModalDialog>
  );
};
