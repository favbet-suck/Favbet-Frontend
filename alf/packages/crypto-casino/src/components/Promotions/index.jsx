import { Promotions as PromotionsCore } from '@namespace/promotions';

const Promotions = ({ id }) => {
  return (
    <PromotionsCore
      id={id}
      isNeedToShowTags={false}
      isNeedFullCoverEmpty={true}
      isNeedSplittedPromos={true}
    />
  );
};

export default Promotions;
