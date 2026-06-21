import { ATextBreed, ATextSize } from '@alf/uikit/src/components/Link';
import { BonusPopup as CoreBonusPopup } from '@namespace/bonuses';

const TITLE_CONFIG = {
  size: 'xl' as ATextSize,
  breed: 'BU' as ATextBreed,
  color: 'accent_color_4'
};

export const BonusPopup = (props: {
  onAccept: () => void;
  onClose: () => void;
  title: string;
  subtitle: string;
  acceptButtonText: string;
}) => (
  <CoreBonusPopup
    showImage={true}
    buttonIntent="primary"
    iconColor="txt_color_4"
    titleConfig={TITLE_CONFIG}
    {...props}
  />
);
