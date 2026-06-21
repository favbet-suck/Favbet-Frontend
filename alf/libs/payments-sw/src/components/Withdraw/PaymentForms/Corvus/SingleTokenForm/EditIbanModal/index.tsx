import { FC } from 'react';
import { identity } from 'lodash-es';
import { AText, Box, Button } from '@alf/uikit';
import { PaymentFormModal } from '../../../../../../common/PaymentFormModal';

import styles from './index.module.css';

interface EditIbanModalProps {
  onCancel: () => void;
  onSave: () => void;
  text: string;
  cancelText: string;
  saveText: string;
}

export const EditIbanModal: FC<EditIbanModalProps> = ({
  onCancel = identity,
  onSave = identity,
  text = '',
  cancelText = '',
  saveText = ''
}) => (
  <PaymentFormModal>
    <Box className={styles.fullWidthWrapper} direction="column" gap="m">
      <AText align="center">{text}</AText>
      <Box className={styles.fullWidthWrapper} gap="m">
        <Button
          onClick={onCancel}
          size="m"
          intent="secondary"
          actionType="color1"
          className={styles.button}
        >
          {cancelText}
        </Button>
        <Button onClick={onSave} size="m" className={styles.button}>
          {saveText}
        </Button>
      </Box>
    </Box>
  </PaymentFormModal>
);
