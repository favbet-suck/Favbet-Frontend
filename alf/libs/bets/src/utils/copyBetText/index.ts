const BET_FIELDS = {
  roundId: 'web.casinohistory.copyRound.roundId',
  gameName: 'web.casinohistory.copyRound.gameName',
  providerName: 'web.casinohistory.copyRound.providerName',
  betTime: 'web.casinohistory.copyRound.betTime',
  bet: 'web.casinohistory.copyRound.bet',
  result: 'web.casinohistory.copyRound.result'
};

type TranslateFn = (key: string) => string;

type CopyBetTextParams = {
  roundId: string | number;
  gameName: string;
  providerName: string;
  date: string;
  providerTotalBet: string | number;
  winResult: Array<string | number>;
  translate: TranslateFn;
};

const formatField = (
  translate: TranslateFn,
  key: string,
  value: string | number,
  isComma = false
) => {
  const translation = translate(key);

  return `${translation}: ${value}${isComma ? ',' : ''}`;
};

export const copyBetText = ({
  roundId,
  gameName,
  providerName,
  date,
  providerTotalBet,
  winResult,
  translate
}: CopyBetTextParams) => {
  const formattedFields = [
    formatField(translate, BET_FIELDS.roundId, roundId),
    formatField(translate, BET_FIELDS.gameName, gameName),
    formatField(translate, BET_FIELDS.providerName, providerName, true),
    formatField(translate, BET_FIELDS.betTime, date),
    formatField(translate, BET_FIELDS.bet, providerTotalBet),
    formatField(translate, BET_FIELDS.result, winResult.join(', '))
  ];

  return formattedFields.join('\n    ');
};
