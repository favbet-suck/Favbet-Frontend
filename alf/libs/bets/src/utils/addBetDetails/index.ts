import { BetElement } from '../../store';

type BetDetailsLists = {
  categoryNames: Array<string | undefined>;
  eventNames: Array<string | undefined>;
  tournamentNames: Array<string | undefined>;
  sportNames: Array<string | undefined>;
  resultTypeNames: Array<string | undefined>;
  marketTemplateIds: Array<string | undefined>;
};

export const addBetDetails = (elements: BetElement[] = []): BetDetailsLists => {
  const categoryNames: BetDetailsLists['categoryNames'] = [];
  const eventNames: BetDetailsLists['eventNames'] = [];
  const tournamentNames: BetDetailsLists['tournamentNames'] = [];
  const sportNames: BetDetailsLists['sportNames'] = [];
  const resultTypeNames: BetDetailsLists['resultTypeNames'] = [];
  const marketTemplateIds: BetDetailsLists['marketTemplateIds'] = [];

  for (const item of elements) {
    categoryNames.push(item.categoryName);
    eventNames.push(item.eventName);
    tournamentNames.push(item.tournamentName);
    sportNames.push(item.sportName);
    resultTypeNames.push(item.resultTypeName);
    marketTemplateIds.push(item.marketTemplateId);
  }

  return {
    categoryNames,
    eventNames,
    tournamentNames,
    sportNames,
    resultTypeNames,
    marketTemplateIds
  };
};
