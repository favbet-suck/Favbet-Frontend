import {
  getSessionStorageValue,
  SESSION_STORAGE_KEYS,
  setSessionStorageValue
} from '@namespace/helpers';
import { CasinoTypeUnion } from '../../types';

export const handleRandomLabel = (
  sessionStorageKey: string,
  labelsOptions: string[]
) => {
  const labelFromSessionStorage = getSessionStorageValue(sessionStorageKey, '');
  if (labelFromSessionStorage) {
    return labelFromSessionStorage;
  }

  const randomLabel =
    labelsOptions[Math.floor(Math.random() * labelsOptions.length)];

  setSessionStorageValue(sessionStorageKey, randomLabel);

  return randomLabel;
};

export const getFirstLvlLobbyLabelBasedOnCasinoType = (
  casinoType: CasinoTypeUnion,
  withRandomizer: boolean
) => {
  if (casinoType === 'casinoLive') {
    return 'footer.breadcrumbs.casinoLive';
  }
  if (casinoType === 'instantGames') {
    return 'footer.breadcrumbs.instantGames';
  }
  if (!withRandomizer) {
    return 'footer.breadcrumbs.onlineCasino';
  }

  return handleRandomLabel(
    SESSION_STORAGE_KEYS.CASINO_BREADCRUMP_FIRST_LEVEL_LABEL,
    [
      'footer.breadcrumbs.onlineCasino',
      'footer.breadcrumbs.casino',
      'footer.breadcrumbs.casinoOnline'
    ]
  );
};

export const getSecondLvlLobbyLabel = (withRandomizer: boolean) => {
  if (!withRandomizer) {
    return 'footer.breadcrumbs.slotMachines';
  }

  return handleRandomLabel(
    SESSION_STORAGE_KEYS.CASINO_BREADCRUMP_SECOND_LEVEL_LABEL,
    [
      'footer.breadcrumbs.slotMachines',
      'footer.breadcrumbs.slots',
      'footer.breadcrumbs.playingMachines',
      'footer.breadcrumbs.slotOnline'
    ]
  );
};
