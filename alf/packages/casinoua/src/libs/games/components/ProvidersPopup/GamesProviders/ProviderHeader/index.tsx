import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

type ProviderHeader = {
  title?: string;
  classNames?: {
    headerTitleClassName?: string;
    headerTitleWrapperClassName?: string;
  };
};

export const ProviderHeader: React.FC<ProviderHeader> = ({
  title,
  classNames = {}
}) => {
  const { t } = useI18n();
  const { headerTitleClassName, headerTitleWrapperClassName } = classNames;

  return (
    <Box
      className={clsx([styles.wrapper, headerTitleWrapperClassName])}
      align="center"
      justify="between"
    >
      <Box align="center">
        {title && (
          <AText
            breed="BU"
            size="m"
            color="accent_color_6"
            className={clsx([styles.title, headerTitleClassName])}
          >
            {t(title)}
          </AText>
        )}
      </Box>
      <Box className={styles.line} />
    </Box>
  );
};
