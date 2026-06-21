import { ReactElement } from 'react';
import { AText } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';

type HeaderProps = {
  header?: string;
  className?: string;
  color?: string;
};

export const Header = ({
  header,
  className = '',
  color = 'txt_color_3'
}: HeaderProps): ReactElement | null => {
  const { isDesktop } = useDeviceStore();

  if (header) {
    return (
      <AText
        data-role="header-title"
        className={className}
        color={color}
        align="center"
        breed="BU"
        size={isDesktop ? '4xl' : '3xl'}
      >
        {header}
      </AText>
    );
  }

  return null;
};
