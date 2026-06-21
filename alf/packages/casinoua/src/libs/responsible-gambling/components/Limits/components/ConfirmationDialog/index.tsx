import { FC, useEffect } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { Amount } from '@namespace/common';
import { scrollTo } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { getLimitPeriod } from '@namespace/responsible-gambling';
import { UserLimitPeriod } from '../../types';

import styles from './index.module.css';

type ConfirmationDialogProps = {
  handleAccept: () => void;
  handleCancel: () => void;
  limitData: UserLimitPeriod;
  currency: string;
  type: string;
  useOnlyOneKey: boolean;
};

const ConfirmationDialog: FC<ConfirmationDialogProps> = ({
  handleAccept,
  handleCancel,
  limitData,
  currency,
  useOnlyOneKey = false,
  type
}) => {
  const { amount, period } = limitData;
  const { t } = useI18n();

  useEffect(() => {
    scrollTo();
  }, []);

  return (
    <Box direction="column" className={styles.wrapper}>
      <AText breed="B" size="l" color="po_txt_color_1">
        {t(`responsibleGambling.limits.${type}.confirmDialog.header`)}
      </AText>
      <Box margin="s 0 0 0" align="center">
        <AText breed="R" size="m" color="po_txt_color_1">
          {t(`responsibleGambling.limits.${type}.confirmDialog.period`)}
        </AText>
        &nbsp; &nbsp;
        <AText breed="BU" size="l" color="po_txt_color_1">
          {t(
            `responsibleGambling.limits.${type}.confirmDialog.period.${getLimitPeriod(
              +period
            )}`
          )}
        </AText>
      </Box>
      <Box align="center">
        <AText breed="R" size="m" color="po_txt_color_1">
          {t(`responsibleGambling.limits.${type}.confirmDialog.amount`)}
        </AText>
        &nbsp; &nbsp;
        <Amount
          amount={`${amount} ${currency}`}
          currentAmountBreed="B"
          currentCurrencyBreed="B"
          currentAmountSize="l"
          convertedAmountBreed="B"
          additionalFormatting={true}
        />
      </Box>
      <AText breed="R" size="m" color="po_txt_color_1" className={styles.text}>
        {t(`responsibleGambling.limits.${type}.confirmDialog.text`)}
      </AText>
      {!useOnlyOneKey && (
        <>
          <AText
            breed="R"
            size="m"
            color="po_txt_color_1"
            className={styles.text}
          >
            {t(`responsibleGambling.limits.${type}.confirmDialog.text2`)}
          </AText>
          <AText
            breed="R"
            size="m"
            color="po_txt_color_1"
            className={styles.text}
          >
            {t(`responsibleGambling.limits.${type}.confirmDialog.text3`)}
          </AText>
        </>
      )}
      <Box top="ms" gap="s">
        <Button
          type="button"
          actionType="color2"
          intent="primary"
          size="l"
          fullWidth={true}
          onClick={handleCancel}
        >
          {t('responsibleGambling.limits.confirmDialog.cancel')}
        </Button>
        <Button
          type="button"
          actionType="color1"
          intent="primary"
          size="l"
          fullWidth={true}
          onClick={handleAccept}
        >
          {t('responsibleGambling.limits.confirmDialog.accept')}
        </Button>
      </Box>
    </Box>
  );
};

export default ConfirmationDialog;
