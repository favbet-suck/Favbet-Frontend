import { FC, useCallback, useState } from 'react';
import { AText, Box, Overlay } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import ErrorContent from './ErrorContent';
import MainContent from './MainContent';
import SuccessContent from './SuccessContent';

import styles from './index.module.css';

type UploadINNModalProps = {
  onClose: () => void;
};

const UploadINNModal: FC<UploadINNModalProps> = ({ onClose }) => {
  const [isSucceed, setIsSucceed] = useState(false);
  const [isFailed, setIsFailed] = useState(false);
  const { t } = useI18n();

  const handleSuccess = useCallback(() => {
    setIsSucceed(true);
  }, []);

  const handleError = useCallback(() => {
    setIsFailed(true);
  }, []);

  const handleReset = useCallback(() => {
    setIsFailed(false);
  }, []);

  return (
    <Overlay classNames={{ wrapperClass: styles.overlay }}>
      <Box direction="column" className={styles.modalDialog}>
        <Box className={styles.header}>
          <AText
            breed="B"
            size="l"
            color="po_txt_color_2"
            className={styles.title}
          >
            {t('balance.withdraw.ptinVerificationWindow.title')}
          </AText>

          <Box direction="column" justify="center">
            <Icon
              color="po_txt_color_2"
              name="icons/general/action/close"
              size="s"
              className={styles.closeIcon}
              onClick={onClose}
            />
          </Box>
        </Box>

        <Box className={styles.contentContainer}>
          {isSucceed && <SuccessContent />}

          {isFailed && <ErrorContent onReset={handleReset} />}

          {!isSucceed && !isFailed && (
            <MainContent onSuccess={handleSuccess} onError={handleError} />
          )}
        </Box>
      </Box>
    </Overlay>
  );
};

export default UploadINNModal;
