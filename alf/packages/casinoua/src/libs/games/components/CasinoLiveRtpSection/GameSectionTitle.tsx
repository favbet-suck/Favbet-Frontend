import { useState } from 'react';
import { AText, Box, Popover } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

type GameSectionTitleProps = {
  title: string;
  tooltipTitle: string;
};

export const GameSectionTitle = ({
  title,
  tooltipTitle
}: GameSectionTitleProps) => {
  const { t } = useI18n();
  const { isMobile } = useDeviceStore();
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);

  return (
    <Box align="center" margin="0 0 m 0">
      {!isMobile && (
        <AText breed="BU" size="m" color="accent_color_6">
          {t(title)}
        </AText>
      )}
      <Popover
        classNames={{
          contentClass: styles.tooltipContent,
          ...(isMobile && {
            wrapperClass: styles.tooltipTrigger
          })
        }}
        isOpenExternal={isPopoverOpen}
        trigger={
          <Box align="center">
            {isMobile && (
              <AText breed="BU" size="m" color="accent_color_6">
                {t(title)}
              </AText>
            )}
            <Box
              onMouseEnter={() => setIsPopoverOpen(true)}
              onMouseLeave={() => setIsPopoverOpen(false)}
              left="s"
            >
              <Icon
                name="icons/general/state/info2"
                size="s"
                color="accent_color_1"
              />
            </Box>
          </Box>
        }
        content={
          <Box padding="xs">
            <AText breed="R" size="m" color="txt_color_1">
              {t(tooltipTitle)}
            </AText>
          </Box>
        }
      />
    </Box>
  );
};
