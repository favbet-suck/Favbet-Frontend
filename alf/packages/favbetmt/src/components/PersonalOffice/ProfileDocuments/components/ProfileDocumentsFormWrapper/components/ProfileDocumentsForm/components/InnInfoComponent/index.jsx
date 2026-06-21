import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

const InnInfoComponent = () => {
  const { t } = useI18n();

  return (
    <Box className={styles.infoMessage}>
      <AText color="po_txt_color_3" size="s" align="left">
        <p
          dangerouslySetInnerHTML={{
            __html: t('personalInfo.profile.iddField.info')
          }}
        />
      </AText>
    </Box>
  );
};

export default InnInfoComponent;
