import { useCallback, useMemo } from 'react';
import { useStatuses } from '@namespace/account';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useDeviceStore } from '@namespace/device';
import {
  useGetFeedName,
  useGetRandomGamePopupConfig,
  useModal,
  useTriggerAfterDelay
} from '../../hooks';
import { useIsFeedDataLoaded } from '../../store';
import { CasinoTypeUnion } from '../../types';
import { RandomGamePickerCallbackArgs } from './types';
import RandomGamePicker from '.';

export const useHandleRandomGamePicker = ({
  casinoType,
  withAutoOpen = false
}: {
  casinoType: CasinoTypeUnion;
  withAutoOpen?: boolean;
}) => {
  const { isDesktop } = useDeviceStore();
  const logAmplitude = useLogAmplitude();

  const randomGamePopupConfig = useGetRandomGamePopupConfig();
  const {
    isEnabled,
    withIdle = false,
    allowedCasinoTypes,
    autoShowPopupAfterInactiveSeconds = 15
  } = randomGamePopupConfig || {};
  const { isPassportVerifiedByRisk } = useStatuses();

  const feedName = useGetFeedName(casinoType);
  const isMainFeedDataLoaded = useIsFeedDataLoaded(feedName);

  const isRandomGamePickerAllowed = Boolean(
    isEnabled &&
      !isDesktop &&
      isPassportVerifiedByRisk &&
      isMainFeedDataLoaded &&
      allowedCasinoTypes?.includes(casinoType)
  );

  const {
    isOpen,
    openModal: openRandomGamePickerModal,
    closeModal: closeRandomGamePickerModal
  } = useModal();

  const logRandomGamePicker = useCallback(
    ({
      spinClickedCounter,
      action
    }: RandomGamePickerCallbackArgs & { action: 'launch' | 'close' }) => {
      logAmplitude({
        actionName: LOG_ACTIONS.CASINO_RANDOM_GAME_POPUP,
        attributes: {
          spin_click_count: spinClickedCounter,
          action,
          section_name: withAutoOpen ? 'lobby' : 'search'
        }
      });
    },
    [logAmplitude, withAutoOpen]
  );

  const autoOpenPopupOnIdle = useCallback(() => {
    if (!isOpen) {
      openRandomGamePickerModal();
    }
  }, [isOpen, openRandomGamePickerModal]);

  useTriggerAfterDelay({
    allowTrigger: isRandomGamePickerAllowed && withAutoOpen,
    delaySeconds: autoShowPopupAfterInactiveSeconds || 15,
    onTrigger: autoOpenPopupOnIdle,
    once: true,
    withIdle
  });

  const RandomGamePickerNode = useMemo(() => {
    return isRandomGamePickerAllowed && isOpen ? (
      <RandomGamePicker
        onClose={({ spinClickedCounter }) => {
          closeRandomGamePickerModal();
          logRandomGamePicker({ spinClickedCounter, action: 'close' });
        }}
        onPlay={({ spinClickedCounter }) => {
          logRandomGamePicker({ spinClickedCounter, action: 'launch' });
        }}
        casinoType={casinoType}
      />
    ) : null;
  }, [
    isRandomGamePickerAllowed,
    isOpen,
    casinoType,
    closeRandomGamePickerModal,
    logRandomGamePicker
  ]);

  return {
    isOpen,
    openRandomGamePickerModal,
    closeRandomGamePickerModal,
    RandomGamePickerNode,
    isRandomGamePickerAllowed
  };
};
