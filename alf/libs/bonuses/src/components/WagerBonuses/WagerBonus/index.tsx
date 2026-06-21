import { useMemo } from 'react';
import clsx from 'clsx';
import { AText, Box, ProgressBar } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useBonusTitleFormatter } from '../../../hooks/useBonusTitle';
import { CrmWagerBonusType, NormalizedBsWagerBonusType } from '../../../types';
import { WagerContent } from './WagerContent';

import styles from './index.module.css';

export const WagerBonus = ({
  bonus,
  currency,
  classNames = {},
  wagerBonusProps,
  progressBarClassNames = {}
}: {
  bonus: NormalizedBsWagerBonusType | CrmWagerBonusType;
  classNames: Record<string, string>;
  progressBarClassNames: Record<string, string>;
  currency: string;
  wagerBonusProps?: {
    progressBarProgressColor: string;
    progressBarContainerColor: string;
    currencyToSymbol: boolean;
    formatTitle?: boolean;
  };
}) => {
  const { outputBetTotal, outputMaxTotal, name } = bonus;
  const { wageredPercent: wageredPercentFromResponse, campaignId } =
    'wageredPercent' in bonus ? bonus : {};
  const { bonusModelId } = 'bonusModelId' in bonus ? bonus : {};

  const { isDisplayCurrencySymbol = false } = useOtherSettings();

  const titleFormatter = useBonusTitleFormatter();

  const {
    bonusName = '',
    container = '',
    wagerWrapper = '',
    wagerPercentage = '',
    wagerOptions = '',
    wagerDescriptionWrapper = ''
  } = classNames;
  const {
    progressBarProgressColor = 'accent_color_3',
    progressBarContainerColor = 'po_bg_color_5',
    currencyToSymbol = false,
    formatTitle = false
  } = wagerBonusProps || {};
  const wageredPercent = useMemo(() => {
    const value = (Number(outputBetTotal) / Number(outputMaxTotal)) * 100;
    return value >= 100 ? 100 : value.toFixed(2);
  }, [outputBetTotal, outputMaxTotal]);

  const { t } = useI18n();

  let title = t(
    `content.bonus.template.name.${
      campaignId ? `bs.${campaignId}` : bonusModelId
    }`,
    name
  );

  if (formatTitle) {
    title = titleFormatter(
      {
        ...(bonus as NormalizedBsWagerBonusType),
        currency
      },
      title
    );
  }

  return (
    <div className={clsx([styles.container, container])}>
      <Box justify="center" direction="column" className={wagerWrapper}>
        <AText
          className={clsx([styles.bonusName, bonusName])}
          align="center"
          breed="B"
          size="s"
          color="po_txt_color_1"
        >
          {title}
        </AText>
        <Box
          bottom="xs"
          top="xs"
          justify="center"
          className={clsx([wagerDescriptionWrapper])}
        >
          <AText
            breed="B"
            size="s"
            color="po_txt_color_1"
            className={clsx([styles.wagerPercentage, wagerPercentage])}
          >
            <span>{`${Math.floor(Number(wageredPercentFromResponse) || Number(wageredPercent))}`}</span>
            <span className={styles.percent}>%</span>
          </AText>
          <WagerContent
            currency={currency}
            currencyToSymbol={currencyToSymbol}
            wagerOptions={wagerOptions}
            outputBetTotal={Number(outputBetTotal)}
            outputMaxTotal={Number(outputMaxTotal)}
            isDisplayCurrencySymbol={isDisplayCurrencySymbol}
          />
        </Box>
      </Box>
      <ProgressBar
        currentValue={Number(outputBetTotal)}
        totalValue={Number(outputMaxTotal)}
        progressColor={progressBarProgressColor}
        containerColor={progressBarContainerColor}
        classNames={progressBarClassNames}
      />
    </div>
  );
};
