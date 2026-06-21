import React, { useState } from 'react';
import { AText, Box, Popover } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { IGameSectionTitleProps } from './types';

import styles from './index.module.css';

export const GameSectionTitle: React.FC<IGameSectionTitleProps> = ({
  title,
  tooltipTitle
}) => {
  const { t } = useI18n();
  const { isMobile }: { isMobile: boolean } = useDeviceStore();
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);

  return (
    <Box align="center" margin="0 0 m 0" data-role="game-section-title">
      {!isMobile && (
        <AText
          breed="RU"
          size="xl"
          color="txt_color_3"
          data-role="game-section-title-text"
        >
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
          <Box align="center" data-role="popover-trigger-container">
            {isMobile && (
              <AText
                breed="RU"
                size="xl"
                color="txt_color_3"
                data-role="popover-trigger-mobile-text"
              >
                {t(title)}
              </AText>
            )}
            <Box
              onMouseEnter={() => setIsPopoverOpen(true)}
              onMouseLeave={() => setIsPopoverOpen(false)}
              left="s"
              data-role="popover-trigger-icon-wrapper"
            >
              <Icon
                name="icons/general/state/info2"
                size="s"
                color="btn_quaternary_color_3"
                data-role="popover-trigger-icon"
              />
            </Box>
          </Box>
        }
        content={
          <Box padding="s m" data-role="tooltip-content">
            <AText
              breed="B"
              size="s"
              color="notification_txt_color_1"
              data-role="tooltip-content-text"
            >
              {t(tooltipTitle)}
            </AText>
          </Box>
        }
      />
    </Box>
  );
};
