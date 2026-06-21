import { CoreClose } from '@namespace/common';

const ICON_CONFIG = {
  size: 's',
  color: 'po_subheader_txt_color_1',
  name: 'icons/general/action/close'
};

export const Close = (props) => (
  <CoreClose {...props} isBordered={false} iconConfig={ICON_CONFIG} />
);
