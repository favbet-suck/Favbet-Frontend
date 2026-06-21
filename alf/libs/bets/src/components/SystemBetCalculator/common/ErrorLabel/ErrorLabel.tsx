import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

type ErrorLabelProps = {
  labelText: string;
  withBackground?: boolean;
};

export const ErrorLabel = ({
  labelText,
  withBackground = false
}: ErrorLabelProps) => {
  const { t } = useI18n();

  return (
    <Box
      data-role={labelText && `system-bet-calc-error-${labelText}`}
      className={withBackground ? styles.wrapperBack : styles.wrapper}
      align="center"
    >
      <Icon
        name="icons/general/alert/error"
        size="s"
        color={withBackground ? 'txt_color_4' : 'txt_error'}
        className={styles.icon}
      />
      <AText
        size="s"
        breed="R"
        color={withBackground ? 'txt_color_4' : 'txt_error'}
      >
        {t(`system-bet-calculator.${labelText}`)}
      </AText>
    </Box>
  );
};
