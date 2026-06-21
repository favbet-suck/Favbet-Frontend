import { FC, useEffect } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { Amount } from '@namespace/common';
import { scrollTo } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { MultiPeriodPayload } from '../types';

import styles from './index.module.css';

interface IProps {
  handleAccept: () => void;
  handleCancel: () => void;
  limitData: MultiPeriodPayload;
}

export const ConfirmationDialogV2: FC<IProps> = ({
  handleAccept,
  handleCancel,
  limitData = []
}) => {
  const { defaultCurrency: currency, mgaCurrency } = useUserStore([
    'defaultCurrency',
    'mgaCurrency'
  ]);
  const { t } = useI18n();

  const depositLimitData = limitData.find(
    (item) => item.type === 'deposit_multi_period'
  );
  const durationLimitData = limitData.find(
    (item) => item.type === 'game_activity_multi_period'
  );

  const getDurationLimitUnit = (hours: number) =>
    hours % 10 === 1
      ? t(
          'web.responsiblegambling.simplifiedinterface.depositlimits.sessionduration.hour'
        )
      : t('web.responsiblegambling.v2.duration.custom.unit');

  const getDurationLimitValue = (minutes: number) => {
    const hours = Math.round(minutes / 60);
    return `${hours} ${getDurationLimitUnit(hours)}`;
  };

  useEffect(() => {
    scrollTo();
  }, []);

  return (
    <Box direction="column" className={styles.wrapper}>
      <Box direction="column">
        <AText breed="B" size="l" color="po_txt_color_1">
          {t('web.responsiblegambling.v2.confirmdialog.text')}
        </AText>
        <Box top="m" direction="column">
          <AText breed="B" size="l" color="po_txt_color_1">
            {t('web.responsiblegambling.v2.deposit.title')}
          </AText>
          {depositLimitData?.data.map((limit) => {
            return (
              <Box top="s" align="center" key={limit.period}>
                <AText>
                  {t(`web.responsiblegambling.v2.period.${limit.period}`)} -{' '}
                </AText>
                &nbsp;
                <Amount
                  amount={`${limit.threshold} ${mgaCurrency ?? currency}`}
                  currentAmountBreed="B"
                  currentCurrencyBreed="B"
                  currentAmountSize="l"
                  additionalFormatting={true}
                />
              </Box>
            );
          })}
        </Box>
      </Box>

      <Box direction="column" top="m">
        <AText breed="B" size="l" color="po_txt_color_1">
          {t('web.responsiblegambling.v2.gameduration.title')}
        </AText>
        {durationLimitData?.data.map((limit) => {
          return (
            <Box top="s" align="center" key={limit.period}>
              <AText>
                {t(`web.responsiblegambling.v2.period.${limit.period}`)} -{' '}
              </AText>
              &nbsp;
              <AText breed="B" size="l">
                {getDurationLimitValue(limit.threshold)}
              </AText>
            </Box>
          );
        })}
      </Box>

      <Box direction="column" top="m">
        <AText breed="R" size="m" color="po_txt_color_1">
          {t('web.responsiblegambling.v2.confirmdialog.info1')}
        </AText>
        <AText breed="R" size="m" color="po_txt_color_1">
          {t('web.responsiblegambling.v2.confirmdialog.info2')}
        </AText>
        <AText breed="R" size="m" color="po_txt_color_1">
          {t('web.responsiblegambling.v2.confirmdialog.info3')}
        </AText>
      </Box>

      <Button
        type="button"
        actionType="color1"
        intent="secondary"
        size="l"
        onClick={handleAccept}
        className={styles.acceptButton}
      >
        {t('web.responsiblegambling.v2.confirmdialog.button.accept')}
      </Button>
      <Button
        type="button"
        actionType="color1"
        intent="primary"
        size="l"
        onClick={handleCancel}
      >
        {t('web.responsiblegambling.v2.confirmdialog.button.cancel')}
      </Button>
    </Box>
  );
};
