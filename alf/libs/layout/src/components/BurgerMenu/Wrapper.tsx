import {
  cloneElement,
  ReactElement,
  useContext,
  useEffect,
  useState
} from 'react';
import { useSportsSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { SPORT_IDS } from '@namespace/sports';
import {
  sportsbookActions,
  useSportsBookDataState,
  useSportsbookStore
} from '@namespace/sports/src/store';
import { useVirtualSportsProviders } from '@namespace/virtual-sports';
import { POST_MESSAGE_TYPES, usePostMessage } from '@namespace/widget';
import {
  CYBERSPORT,
  LIVE,
  LOTTERIES,
  PROMO,
  SPORTS,
  TOURNAMENT,
  VIRTUALS
} from './constants';
import { BurgerMenuContext } from './context';

const { FETCH_SPORTS_BOOK_DATA, FETCH_CATEGORIES_AND_TOURNAMENTS } =
  sportsbookActions;

const { BURGER_MENU_OPEN, BURGER_MENU_CLOSE } = POST_MESSAGE_TYPES;

const BurgerMenuWrapper = ({ children }: { children: ReactElement }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { deviceFormFactor } = useDeviceStore();
  const { language } = useI18n();
  const categoriesAndTournamentsDataState = useSportsbookStore(
    'categoriesAndTournamentsDataState'
  );
  const [burgerMenu] = useContext(BurgerMenuContext);
  const { activeTab } = burgerMenu;
  const { isSportsBookDataLoaded } = useSportsBookDataState();
  const virtualProviders = useVirtualSportsProviders();
  const { postMessage } = usePostMessage();
  const { timeRangeForAllPeriodByEvents } = useSportsSettings();

  useEffect(() => {
    const messageData = '';
    if (isOpen) {
      postMessage(BURGER_MENU_OPEN, messageData);
    } else {
      postMessage(BURGER_MENU_CLOSE, messageData);
    }
  }, [isOpen, postMessage]);

  useEffect(() => {
    if (isOpen) {
      switch (activeTab) {
        case SPORTS:
        case LIVE:
          if (!isSportsBookDataLoaded) {
            FETCH_SPORTS_BOOK_DATA({
              lang: language,
              timeRange: timeRangeForAllPeriodByEvents
            });
          }
          break;
        case CYBERSPORT:
          FETCH_CATEGORIES_AND_TOURNAMENTS({
            lang: language,
            sportId: SPORT_IDS.CYBERSPORT,
            timeRange: timeRangeForAllPeriodByEvents
          });

          break;
        case VIRTUALS:
        case LOTTERIES:
        case PROMO:
        case TOURNAMENT:
          break;
        default:
      }
    }
  }, [
    language,
    activeTab,
    isOpen,
    categoriesAndTournamentsDataState,
    isSportsBookDataLoaded,
    deviceFormFactor,
    virtualProviders
  ]);

  return cloneElement(
    children as ReactElement<{
      isOpen: boolean;
      setIsOpen: unknown;
    }>,
    { isOpen, setIsOpen }
  );
};

export default BurgerMenuWrapper;
