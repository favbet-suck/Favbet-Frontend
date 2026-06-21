import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

type StepLabelProps = {
  labelText: string;
  text: string;
};

export const StepLabel = ({ labelText, text }: StepLabelProps) => {
  const { t } = useI18n();

  return (
    <Box margin="0 0 ms 0">
      <Box
        data-role={labelText && `step-label-number-${labelText}`}
        className={styles.stepIcon}
        align="center"
        justify="center"
      >
        <AText size="s" breed="R" color="txt_color_4">
          {labelText}
        </AText>
      </Box>
      <AText
        data-role={labelText && `step-label-text-${labelText}`}
        size="m"
        breed="R"
        color="txt_color_3"
      >
        {t(`system-bet-calculator.${text}`)}
      </AText>
    </Box>
  );
};
