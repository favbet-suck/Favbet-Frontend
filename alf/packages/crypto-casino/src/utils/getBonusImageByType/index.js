const BONUS_IMAGE_BY_TYPE = {
  freespin: 'fundsPWS',
  bonussystem: 'bonussystem',
  cashback: 'cashback',
  funds: 'funds',
  prewager: 'bonussystem'
};

export const getBonusImageByType = ({
  bonusType,
  bonusImageType,
  isShowFundsImages,
  isShowMultilangImages,
  imageUrl,
  language
}) => {
  const bonusImage = isShowFundsImages
    ? BONUS_IMAGE_BY_TYPE[bonusType || bonusImageType]
    : BONUS_IMAGE_BY_TYPE.funds;

  return (
    imageUrl ||
    `/images/bonuses/${isShowMultilangImages ? `${language}/` : ''}${bonusImage}.png`
  );
};
