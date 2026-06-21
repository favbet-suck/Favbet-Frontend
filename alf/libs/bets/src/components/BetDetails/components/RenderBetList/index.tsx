import { useDeviceStore } from '@namespace/device';
import { BetDetailsCardList } from '../DetailsCardsList';
import { BetDetailsTable } from '../DetailsTable';
import { RenderBetListProps } from '../types';

export const RenderBetList = ({
  elements = [],
  cardType
}: RenderBetListProps) => {
  const { isMobile } = useDeviceStore();

  if (isMobile) {
    return <BetDetailsCardList elements={elements} cardType={cardType} />;
  }

  return <BetDetailsTable elements={elements} cardType={cardType} />;
};
