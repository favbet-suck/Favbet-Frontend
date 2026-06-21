import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon, Image } from '@namespace/icons2';
import { useBannerView } from '@namespace/layout';

import styles from './index.module.css';

export const MaintenancePopup = (props) => {
  const { expires, message, title } = props;
  const { t } = useI18n();
  const { isShowBanner, setViewed } = useBannerView(
    'maintenance-popup',
    expires
  );

  const onClose = () => {
    setViewed();
  };

  if (!isShowBanner) {
    return null;
  }

  return (
    <Box className={styles.container}>
      <Box gap="s" flex="1" className={styles.content}>
        <Image name="general/attention" width="40px" height="40px" alt="" />
        <Box direction="column">
          <AText size="l" className={styles.title}>
            {t(title)}
          </AText>
          <AText
            className={styles.message}
            dangerouslySetInnerHTML={{
              __html: t(message)
            }}
          />
        </Box>
        <Box className={styles.close}>
          <Icon
            color="btn_close_light_color"
            size="s"
            name="icons/general/action/close"
            onClick={onClose}
          />
        </Box>
      </Box>
    </Box>
  );
};
