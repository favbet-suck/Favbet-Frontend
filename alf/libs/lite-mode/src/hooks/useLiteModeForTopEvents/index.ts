import { useState } from 'react';
import { useLiteMode } from '../useLiteMode';

export const useLiteModeForTopEvents = () => {
  const liteMode = useLiteMode();
  const [isContentVisible, setContentVisible] = useState(!liteMode);

  return {
    isContentVisible,
    setContentVisible: () => setContentVisible(true),
    showLoadIcon: !isContentVisible && liteMode
  };
};
