type OutcomeCoefItem = {
  outcomeCoef?: number;
};

export const getTotalOdds = (
  outcomes: OutcomeCoefItem[],
  cardCoef: number
): number => {
  let result = 1;

  for (const { outcomeCoef } of outcomes) {
    const currentResult = outcomeCoef ? outcomeCoef * result : 0;

    if (currentResult < cardCoef) {
      result = currentResult;
      continue;
    }

    result = cardCoef;
  }

  return result;
};
