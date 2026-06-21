import { FC } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { Amount } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import {
  CUSTOM_AMOUNT_OPTION,
  CUSTOM_SESSION_DURATION
} from '../../../../constants';
import { getLimitPeriod } from '../../../../utils/getLimitPeriod';
import { SaveLimitsArgs } from '../../types';

import styles from './index.module.css';

interface IProps {
  handleAccept: () => void;
  handleCancel: () => void;
  limitData: SaveLimitsArgs;
  currency: string;
}

export const ConfirmationDialog: FC<IProps> = ({
  handleAccept,
  handleCancel,
  limitData = {},
  currency
}) => {
  const { t } = useI18n();
  const { period, limit, amount, duration = 0, durationAmount } = limitData;
  const depositLimit = limit === CUSTOM_AMOUNT_OPTION ? amount : limit;

  const durationLimit =
    duration === CUSTOM_SESSION_DURATION ? durationAmount : +duration / 60 / 60;

  const durationLimitValue = `${durationLimit} ${t(
    durationLimit === 1
      ? 'web.responsiblegambling.simplifiedinterface.depositlimits.sessionduration.hour'
      : 'web.responsiblegambling.simplifiedinterface.depositlimits.sessionduration.hours1'
  )}`;

  return (
    <Box direction="column" className={styles.wrapper}>
      <AText breed="B" size="l" color="po_txt_color_1">
        {t('web.responsiblegambling.gamingactivity.confirmdialog.header')}
      </AText>
      <Box top="s" align="center">
        <AText breed="R" size="m" color="po_txt_color_1">
          {t('web.responsiblegambling.gamingactivity.confirmdialog.period')}
        </AText>
        &nbsp;
        <AText breed="B" size="l" color="po_txt_color_1" transform="uppercase">
          {t(
            `responsibleGambling.limits.depositLimit.confirmDialog.period.${getLimitPeriod(
              period
            )}`
          )}
        </AText>
      </Box>
      <Box top="s" align="center">
        <AText breed="R" size="m" color="po_txt_color_1">
          {t('web.responsiblegambling.gamingactivity.confirmdialog.amount')}
        </AText>
        &nbsp;
        <Amount
          amount={`${depositLimit} ${currency}`}
          currentAmountBreed="B"
          currentCurrencyBreed="B"
          currentAmountSize="l"
          additionalFormatting={true}
        />
      </Box>
      <Box top="s" bottom="s" align="center">
        <AText breed="R" size="m" color="po_txt_color_1">
          {t(
            'web.responsiblegambling.gamingactivity.confirmdialog.sessionduration'
          )}
        </AText>
        &nbsp;
        <AText breed="B" size="l" color="po_txt_color_1">
          {durationLimitValue}
        </AText>
      </Box>
      <AText breed="R" size="m" color="po_txt_color_1">
        {t('web.responsiblegambling.gamingactivity.confirmdialog.info')}
      </AText>
      <Button
        type="button"
        actionType="color1"
        intent="primary"
        size="l"
        onClick={handleAccept}
        className={styles.acceptButton}
      >
        {t(
          'web.responsiblegambling.gamingactivity.confirmdialog.button.accept'
        )}
      </Button>
      <Button
        type="button"
        actionType="color1"
        intent="secondary"
        size="l"
        onClick={handleCancel}
      >
        {t(
          'web.responsiblegambling.gamingactivity.confirmdialog.button.cancel'
        )}
      </Button>
    </Box>
  );
};
