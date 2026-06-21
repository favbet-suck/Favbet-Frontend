import { useCallback, useMemo, useState } from 'react';
import { useDeviceStore } from '@namespace/device';
import { CasinoTypeUnion } from '@namespace/games/src/types';
import { POPUP_TYPES } from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import {
  useAddSearchParams,
  useHistory,
  useSearchParams
} from '@namespace/router';
import { SearchPopup } from '../components/Popup';
import { SearchPopupType } from '../types';

export const useSearchPopup = ({
  casinoType,
  initialPopupType
}: {
  casinoType: CasinoTypeUnion;
  initialPopupType?: SearchPopupType;
}) => {
  const searchParams = useSearchParams();
  const addSearchParams = useAddSearchParams();
  const { isDesktop } = useDeviceStore();
  const { push } = useHistory();
  const { pathname } = useLocation();
  const { popup } = searchParams;

  const [opnnedPopupType, setOpennedPopupType] = useState<
    SearchPopupType | undefined
  >(initialPopupType);

  const openPopupHandler = useCallback((popupName: SearchPopupType) => {
    if (isDesktop) {
      setOpennedPopupType(popupName);

      return;
    }

    addSearchParams({ popup: POPUP_TYPES.NAV_SEARCH }, null, true);
  }, []);

  const closePopupHandler = useCallback(() => {
    setOpennedPopupType(undefined);
    if (popup === POPUP_TYPES.NAV_SEARCH) {
      push(pathname);
    }
  }, [popup]);

  const Popup = useCallback(
    () => (
      <SearchPopup
        openedPopupType={opnnedPopupType}
        onClose={closePopupHandler}
        onSearchTypeChange={setOpennedPopupType}
        casinoConfig={{
          casinoType
        }}
      />
    ),
    [closePopupHandler, opnnedPopupType]
  );

  return useMemo(
    () => ({
      SearchPopup: Popup,
      openSearchPopup: openPopupHandler,
      closeSearchPopup: closePopupHandler
    }),
    [Popup, closePopupHandler, openPopupHandler]
  );
};
