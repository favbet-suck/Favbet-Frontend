import { FC } from 'react';
import { AText, Box } from '@alf/uikit';
import { Support } from '@namespace/auth';
import { useI18n } from '@namespace/i18n';
import FileUploaderContainer from './FileUploaderContainer';

import styles from './index.module.css';

type MainContentProps = {
  onSuccess: () => void;
  onError: (error: unknown) => void;
};

const MainContent: FC<MainContentProps> = ({ onSuccess, onError }) => {
  const { t } = useI18n();

  return (
    <Box direction="column">
      <Box bottom="ms">
        <AText align="center" color="po_txt_color_1" breed="B" size="l">
          {t('balance.withdraw.ptinVerificationWindow.description')}
        </AText>
      </Box>

      <FileUploaderContainer onSuccess={onSuccess} onError={onError} />

      <Box justify="end">
        <Support
          alwaysShowWidget={true}
          hideNeedHelpLabel={true}
          className={styles.supportLink}
          globalAlign="end"
        />
      </Box>
    </Box>
  );
};

export default MainContent;
