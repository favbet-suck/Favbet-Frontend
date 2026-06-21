import { useCallback, useMemo, useRef, useState } from 'react';
import { some } from 'lodash-es';
import { Box, useOnClickOutside } from '@alf/uikit';
import { useFixScroll } from '@namespace/common';
import { CollectionsPopup } from '../../libs/games/components/CollectionsPopup';
import { ProvidersPopup } from '../../libs/games/components/ProvidersPopup';

export const POPUP_TYPE = {
  SEARCH_POPUP: 'SEARCH_POPUP',
  PROVIDER_POPUP: 'PROVIDER_POPUP',
  COLLECTIONS_POPUP: 'COLLECTIONS_POPUP'
};

const initialPopupsState = {
  [POPUP_TYPE.SEARCH_POPUP]: false,
  [POPUP_TYPE.PROVIDER_POPUP]: false,
  [POPUP_TYPE.COLLECTIONS_POPUP]: false
};

export const useGameListPopups = (casinoType) => {
  const [popupsStatus, setPopupsStatus] = useState(initialPopupsState);

  const wrapperRef = useRef(null);

  const openPopupHandler = useCallback((popupName) => {
    setPopupsStatus((prevPopups) => ({
      ...prevPopups,
      [popupName]: !prevPopups[popupName]
    }));
  }, []);

  const isShowPopup = some(popupsStatus);

  const closePopupHandler = useCallback(() => {
    setPopupsStatus(initialPopupsState);
  }, []);

  useFixScroll('gameListPopups', null, isShowPopup);
  useOnClickOutside(closePopupHandler, wrapperRef);

  const Popups = useCallback(
    () => (
      <Box ref={wrapperRef}>
        <ProvidersPopup
          isOpen={popupsStatus[POPUP_TYPE.PROVIDER_POPUP]}
          casinoType={casinoType}
          onClose={closePopupHandler}
          showProvidersTags={true}
        />
        <CollectionsPopup
          isOpen={popupsStatus[POPUP_TYPE.COLLECTIONS_POPUP]}
          casinoType={casinoType}
          onClose={closePopupHandler}
        />
      </Box>
    ),
    [casinoType, closePopupHandler, popupsStatus]
  );

  return useMemo(
    () => ({
      Popups,
      openPopup: openPopupHandler,
      closePopup: closePopupHandler
    }),
    [Popups, closePopupHandler, openPopupHandler]
  );
};
