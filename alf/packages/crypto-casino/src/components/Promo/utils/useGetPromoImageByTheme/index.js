/* 
  FYI: has nothing to do with actual theme. for now only theme is used on cc2 partner;
  need this workaround because for cc2 partner we have two types of promo image 2x1 and 3x1.

  regular (~2x1) is used for:
  - banner image on promo/tournament page on mobile
  - promo/upcoming tournament item in lobby
  - recently completed / similar promotions items
  wide (~3x1) is used for:
  - tournament wide card (active tournaments)
  - banner image on promo/tournament page on desktop
*/

export const useGetPromoImageByTheme = ({ isNeedWideImage }) => {
  const getImgUrl = (light, dark) => (isNeedWideImage ? dark : light);

  return getImgUrl;
};
