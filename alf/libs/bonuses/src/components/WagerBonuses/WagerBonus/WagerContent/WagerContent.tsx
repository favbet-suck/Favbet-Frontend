import clsx from 'clsx';
import { AText } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

export const WagerContent = ({
  wagerOptions,
  outputBetTotal,
  outputMaxTotal,
  currencyToSymbol,
  currency,
  isDisplayCurrencySymbol
}: {
  wagerOptions: string;
  outputBetTotal: number;
  outputMaxTotal: number;
  currencyToSymbol: boolean;
  currency: string;
  isDisplayCurrencySymbol: boolean;
}) => {
  const { c } = useI18n();

  return (
    <AText
      breed="B"
      size="s"
      color="po_txt_color_3"
      className={clsx([wagerOptions])}
    >
      {`(${outputBetTotal} / ${outputMaxTotal} ${
        currencyToSymbol || isDisplayCurrencySymbol
          ? c.formatCurrencySymbol(currency)
          : currency
      })`}
    </AText>
  );
};
