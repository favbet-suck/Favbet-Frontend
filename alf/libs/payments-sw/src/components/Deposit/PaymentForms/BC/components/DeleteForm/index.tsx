import { FC } from 'react';
import { noop } from 'lodash-es';
import { AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from '../../index.module.css';

type DeleteFormProps = {
  handleSubmit: () => void;
  hideModal?: () => void;
};

const DeleteForm: FC<DeleteFormProps> = ({
  hideModal = noop,
  handleSubmit
}) => {
  const { t } = useI18n();

  const handleDelete = () => {
    handleSubmit();
    return hideModal();
  };

  return (
    <Box direction="column" gap="m" flexBasis="100%">
      <AText breed="R" size="l" color="po_txt_color_1" align="center">
        {t('web.pankeeper.deleteNTF')}
      </AText>
      <Box className={styles.buttonWrapper} gap="m">
        <Button
          onClick={hideModal}
          size="l"
          intent="secondary"
          actionType="color1"
        >
          {t('web.pankeeper.cancel')}
        </Button>
        <Button
          onClick={handleDelete}
          size="l"
          intent="primary"
          actionType="color1"
        >
          {t('web.pankeeper.yes')}
        </Button>
      </Box>
    </Box>
  );
};

export default DeleteForm;
