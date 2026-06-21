import { useState } from 'react';
import { Box, Popover } from '@alf/uikit';
import { useJackpotByType } from '../../../../../../jackpotsStore';
import { JackpotType } from '../../../../../../types';
import { JackpotItemDetails } from '../JackpotItemDetails';
import { JackpotItemShortInfo } from '../JackpotItemShortInfo';

import styles from './index.module.css';

export const JackpotItemInBanner = ({
  jackpotType,
  className = ''
}: {
  jackpotType: JackpotType;
  className?: string;
}) => {
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const jackpotInfo = useJackpotByType(jackpotType);

  return (
    <Box
      onMouseEnter={() => setIsPopoverOpen(true)}
      onMouseLeave={() => setIsPopoverOpen(false)}
      data-role="jackpot-item-in-banner-container"
    >
      <Popover
        classNames={{
          wrapperClass: styles.popoverWrapper,
          contentClass: styles.contentClass
        }}
        isOpenExternal={isPopoverOpen}
        disabledToggleInWrapper={true}
        trigger={
          <JackpotItemShortInfo
            jackpotType={jackpotType}
            jackpotInfo={jackpotInfo}
            className={className}
          />
        }
        content={
          <JackpotItemDetails
            jackpotType={jackpotType}
            jackpotInfo={jackpotInfo}
          />
        }
        data-role="jackpot-item-in-banner"
      />
    </Box>
  );
};
