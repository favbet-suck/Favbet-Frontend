import clsx from 'clsx';
import { AText } from '@alf/uikit';

export const WagerContent = ({
  wagerOptions,
  outputBetTotal,
  outputMaxTotal,
  currency
}) => (
  <AText
    breed="B"
    size="s"
    color="po_txt_color_3"
    className={clsx([wagerOptions])}
  >
    {`${outputBetTotal}/${outputMaxTotal} `}
    <span>{currency}</span>
  </AText>
);
