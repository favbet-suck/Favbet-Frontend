import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useGetImage } from '@namespace/themes';

import styles from './index.module.css';

type CustomChatButtonProps = {
  toggleChat: () => void;
  image: string;
  imageDark: string;
  title: string;
  'data-role'?: string;
  className?: string;
};

const CustomChatButton = ({
  toggleChat,
  image,
  imageDark,
  title,
  'data-role': dataRole,
  className
}: CustomChatButtonProps) => {
  const { t } = useI18n();
  const getImg = useGetImage();

  return (
    <Box
      data-role={dataRole && dataRole}
      align="center"
      onClick={toggleChat}
      className={`${styles.bottomPopupItem} ${className || ''}`}
    >
      <img
        data-role={dataRole && `${dataRole}-image`}
        src={getImg(image, imageDark)}
        className={styles.bottomPopupIcon}
        alt=""
      />
      <AText
        data-role={dataRole && `${dataRole}-title`}
        breed="R"
        size="m"
        color="po_menutxt_color_1"
      >
        {t(title)}
      </AText>
    </Box>
  );
};

export default CustomChatButton;
