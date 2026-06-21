import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

const isUsePlex = import.meta.env.IS_USE_PLEX_API_GENERAL?.split(',').includes(
  'promotions'
);

type ClassNames = {
  prizeSize?: string;
  title?: string;
};

type Props = {
  titleText?: string | null;
  titleTranslationKey?: string;
  formattedTournamentPrize?: string | number | null;
  tournamentCurrency?: string;
  promoId?: string;
  className?: string;
  titleColor?: string;
  prizeColor?: string;
  classNames?: ClassNames;
};

export const TournamentHeader = ({
  titleText,
  titleTranslationKey,
  formattedTournamentPrize,
  tournamentCurrency,
  promoId,
  className,
  titleColor = 'txt_color_4',
  prizeColor = 'accent_color_3',
  classNames = {}
}: Props) => {
  const { t, c } = useI18n();

  const { prizeSize = '', title = '' } = classNames;

  return (
    <Box direction="column" className={className}>
      <AText className={title} breed="BU" color={titleColor} size="l">
        {isUsePlex
          ? titleText || promoId
          : t(titleTranslationKey || '', promoId || '')}
      </AText>
      {formattedTournamentPrize && (
        <Box direction="column">
          <Box>
            <AText breed="B" color={prizeColor} className={prizeSize}>
              {formattedTournamentPrize}
            </AText>
            <AText breed="B" color={prizeColor} className={prizeSize}>
              {c.formatCurrencySymbol(tournamentCurrency || '')}
            </AText>
          </Box>
        </Box>
      )}
    </Box>
  );
};
