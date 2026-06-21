import { useOtherSettings } from '@namespace/cms';
import { SEARCH_POPUP_TYPE } from '../../constants';
import { useSearchPopup } from '../../hooks/useSearchPopup';

export const SearchModal = () => {
  const { navigationMenuConfig } = useOtherSettings();
  const { casinoType } = navigationMenuConfig;
  const { SearchPopup } = useSearchPopup({
    casinoType,
    initialPopupType: SEARCH_POPUP_TYPE.CASINO_SEARCH_POPUP
  });

  return <SearchPopup />;
};
