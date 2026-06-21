import { flatten, groupBy, uniqBy } from 'lodash-es';
import { getMarketGroups } from '../../../api/getMarketGroups';
import { useSportsbookStore } from '../../store';
import type { MarketGroup, ServiceId, SportId } from '../../types';

const { setState } = useSportsbookStore;

export const fetchMarketGroupsAction = async ({
  serviceId,
  lang,
  sportId
}: {
  serviceId: ServiceId;
  lang: string;
  sportId: SportId;
}) => {
  const { result: marketGroups = [] } = await getMarketGroups({
    serviceId,
    lang,
    sportId: Number(sportId)
  });

  // TODO: market groups for each sport?
  const nextMarketGroups = uniqBy(flatten(marketGroups), 'marketGroupId')
    .filter(({ marketGroupIsHead }) => marketGroupIsHead === 'no')
    .reduce<MarketGroup[]>((memo, currentValue) => {
      const marketGroupsByMarketTemplateId = groupBy(
        flatten(currentValue.rtMt),
        'marketTemplateId'
      );
      const marketGroupMarkets = Object.entries(
        marketGroupsByMarketTemplateId
      ).reduce(
        (acc, [marketTemplateId, markets]) => ({
          ...acc,
          [marketTemplateId]: markets.map(({ resultTypeId }) => resultTypeId)
        }),
        {}
      );

      return [
        ...memo,
        {
          marketGroupId: currentValue.marketGroupId,
          marketGroupName: currentValue.marketGroupName,
          marketGroupMarkets
        }
      ];
    }, []);

  setState({ marketGroups: nextMarketGroups });
};
