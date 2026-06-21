import {
  PROMO_TYPES,
  Promotions as PromotionsCore
} from '@namespace/promotions';
import { Skeleton } from './components/Skeleton';

const promoSkeletonConfig = {
  [PROMO_TYPES.promotion]: () => <Skeleton type={PROMO_TYPES.promotion} />,
  [PROMO_TYPES.tournament]: () => <Skeleton type={PROMO_TYPES.tournament} />
};

const Promotions = ({ id }) => {
  return (
    <PromotionsCore
      id={id}
      isNeedToShowTags={false}
      isNeedFullCoverEmpty={false}
      isNeedSplittedPromos={true}
      promoSkeletonConfig={promoSkeletonConfig}
    />
  );
};

export default Promotions;
