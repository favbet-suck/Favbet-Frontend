export type CustomSliderArrowsProps = {
  onClickArrowLeft?: () => void;
  onClickArrowRight?: () => void;
  arrowActiveStatus?: {
    isScrollRightImpossible: boolean;
    isScrollLeftImpossible: boolean;
  };
};
export type SingleCustomSliderArrowProps = {
  type: 'right' | 'left';
  onClick?: () => void;
  isDisabled?: boolean;
};
