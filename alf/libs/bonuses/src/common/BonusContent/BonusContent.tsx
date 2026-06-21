import { formatAmount, InnerHtmlContent } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { HTMLSnippet } from '@namespace/snippets';
import {
  BONUS_CONTENT_MACRO_FORMATS,
  BONUS_CONTENT_MACRO_TO_API_MAP
} from '../../constants';
import { DoubleNormalizedBsBonusType, MacrosFieldsType } from '../../types';
import { formatBonusValue } from '../../utils/formatBonusValue';
import { getMacrosData } from '../../utils/getMacrosData';

const isUsePlex = import.meta.env.IS_USE_PLEX_API_GENERAL?.split(',').includes(
  'bonusTemplates'
);

const BonusContent = ({
  bonusDetails,
  needToValidAmounts = false
}: {
  bonusDetails: DoubleNormalizedBsBonusType;
  needToValidAmounts?: boolean;
}) => {
  const { bonusContent, bonusContentId } = bonusDetails;
  const { timezone } = useI18n();
  const macros = getMacrosData(bonusDetails, timezone);

  const transform = (src = ''): string =>
    src.replaceAll(
      /\{([a-z_]+)}/g,
      (match: string, macroName: string): string => {
        if (!(macroName in BONUS_CONTENT_MACRO_TO_API_MAP)) {
          return match;
        }

        const rawValue = needToValidAmounts
          ? formatAmount(macros[macroName as keyof MacrosFieldsType], {
              amountMaxFactor: 8,
              amountMinFactor: 0
            })
          : macros[macroName as keyof MacrosFieldsType];

        const format =
          BONUS_CONTENT_MACRO_FORMATS[
            macroName as keyof typeof BONUS_CONTENT_MACRO_FORMATS
          ];

        return rawValue != null && format != null
          ? (formatBonusValue(rawValue, format) as string)
          : rawValue;
      }
    );

  return isUsePlex && bonusContent ? (
    <InnerHtmlContent
      data-role="bonus-details-content"
      html={transform(bonusContent)}
    />
  ) : (
    <HTMLSnippet
      data-role="bonus-details-content"
      snippetId={bonusContentId}
      transform={transform}
    />
  );
};

export default BonusContent;
