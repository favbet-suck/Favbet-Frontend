import { FC, ReactNode, useEffect } from 'react';
import clsx from 'clsx';
import { Icon } from '@namespace/icons2';
import { AText } from '../AText';
import { Box } from '../Box';
import { Button } from '../Button';
import { Overlay } from '../Overlay';

import styles from './index.module.css';

type ActionTypes = 'color1' | 'color2' | 'color3' | 'color4' | 'color5';
type Indents = 'primary' | 'secondary' | 'tertiary' | 'quaternary' | 'quinary';

interface ClassNames {
  wrapperClass?: string;
  contentClass?: string;
}

interface ModalDialogProps {
  title?: string;
  children?: ReactNode;
  onAccept?: () => void;
  onBlur?: () => void;
  intentAccept?: Indents;
  actionTypeAccept?: ActionTypes;
  intentCancel?: Indents;
  actionTypeCancel?: ActionTypes;
  acceptTitle?: string;
  onCancel?: () => void;
  closeTitle?: string;
  classNames?: ClassNames;
  customButton?: ReactNode;
  modalDialogClassNames?: string;
  modalDialogContentClassName?: string;
}

export const ModalDialog: FC<ModalDialogProps> = ({
  title = '',
  children,
  onAccept,
  onBlur = () => {},
  intentAccept = 'primary',
  actionTypeAccept = 'color1',
  intentCancel = 'quaternary',
  actionTypeCancel = 'color4',
  acceptTitle = '',
  onCancel,
  closeTitle = '',
  classNames = {},
  customButton = null,
  modalDialogClassNames = '',
  modalDialogContentClassName = ''
}) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <Overlay onClick={onBlur} classNames={classNames}>
      <Box
        onClick={(e) => e.stopPropagation()}
        direction="column"
        className={clsx(styles.modalDialog, modalDialogClassNames)}
      >
        {title && (
          <Box align="center" justify="between" className={styles.titleWrapper}>
            <AText
              breed="B"
              size="l"
              color="po_txt_color_2"
              className={styles.title}
            >
              {title}
            </AText>
            <Icon
              onClick={onCancel}
              name="icons/general/action/close"
              size="s"
              color="po_txt_color_2"
              className={styles.close}
            />
          </Box>
        )}
        <Box direction="column" className={modalDialogContentClassName}>
          <Box direction="column" align="center">
            {children}
          </Box>
          {acceptTitle && (
            <Button
              actionType={actionTypeAccept}
              intent={intentAccept}
              type="submit"
              size="l"
              className={styles.acceptBtn}
              onClick={onAccept}
            >
              {acceptTitle}
            </Button>
          )}
          {closeTitle && (
            <Button
              onClick={onCancel}
              actionType={actionTypeCancel}
              intent={intentCancel}
              size="l"
            >
              {closeTitle}
            </Button>
          )}
          {customButton}
        </Box>
      </Box>
    </Overlay>
  );
};
