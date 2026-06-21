import { Promotions as PromotionsCore } from '@namespace/promotions';

const Promotions = ({ id }) => {
  return (
    <PromotionsCore
      id={id}
      isNeedFullCoverEmpty={true}
      isNeedSplittedPromosSkeleton={true}
    />
  );
};

export default Promotions;
